/* Studio di render: reggia, sigilli e (facoltativo) pacco, visti dall'alto con luce da studio.
   Unità = px della tavola finale; origine in alto a sinistra come nelle pagine HTML.
   Il risultato è un PNG trasparente con l'ombra portata, da comporre nelle grafiche. */
import * as T from 'three';
import { RoomEnvironment } from 'three/addons/RoomEnvironment.js';
import { strapNormalMap, strapColorMap, sealTextures, sealProfile, sweepStraight, canvas, rng } from './materiali.js';

const TINTE = {
  rossa: '#9E0C16', // reggia in PP rossa (colore a richiesta del cliente, come da catalogo)
  verde: '#1F5E57', // reggia in PET verde petrolio, come sul sito
  bianca: '#E9ECEE',
  blu: '#1E3F8F', // esempio di colore personalizzato
  acciaio: '#6E757D', // reggia in acciaio
};

export async function render(cfg) {
  await document.fonts.load('600 40px BC');
  await document.fonts.load('800 40px BC');
  const { W, H } = cfg;
  const ss = cfg.ss || 2;
  // riquadro: porzione della tavola da esportare (per tagliare una scena unica slide per slide)
  const R = { x0: 0, x1: W, y0: 0, y1: H, ...(cfg.riquadro || {}) };
  const OW = R.x1 - R.x0, OH = R.y1 - R.y0;
  const renderer = new T.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true });
  renderer.setPixelRatio(ss);
  renderer.setSize(OW, OH);
  renderer.setClearColor(0x000000, 0);
  renderer.toneMapping = T.ACESFilmicToneMapping;
  renderer.toneMappingExposure = cfg.esposizione || 1.0;
  renderer.outputColorSpace = T.SRGBColorSpace;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = T.VSMShadowMap;
  document.body.appendChild(renderer.domElement);

  const scene = new T.Scene();
  const pmrem = new T.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environmentIntensity = cfg.ambiente ?? 0.45;

  const tilt = ((cfg.camera?.tilt || 0) * Math.PI) / 180;
  const D = 6000;
  let cam;
  if (cfg.camera?.fov) {
    // prospettiva da still life: riflessi localizzati, fianchi visibili (solo scene non tagliate a riquadri)
    const fov = cfg.camera.fov;
    const dist = (H / 2) / Math.tan(((fov / 2) * Math.PI) / 180);
    cam = new T.PerspectiveCamera(fov, W / H, 10, dist * 4);
    cam.position.set(0, -Math.sin(tilt) * dist, Math.cos(tilt) * dist);
  } else {
    cam = new T.OrthographicCamera(R.x0 - W / 2, R.x1 - W / 2, H / 2 - R.y0, H / 2 - R.y1, 1, 20000);
    cam.position.set(0, -Math.sin(tilt) * D, Math.cos(tilt) * D);
  }
  cam.up.set(0, 1, 0);
  cam.lookAt(0, 0, 0);

  if (cfg.ruotaAmbiente) scene.environmentRotation.set(tilt * cfg.ruotaAmbiente, 0, 0);

  const P = (x, y) => [x - W / 2, H / 2 - y]; // da coordinate tavola a scena

  // Luce principale con ombra morbida (in alto a sinistra, davanti) + riempimento dall'ambiente
  const L = cfg.luce || {};
  const sun = new T.DirectionalLight(0xfff6ea, L.intensita ?? 2.0);
  const dir = new T.Vector3(...(L.dir || [-0.45, 0.7, 1])).normalize();
  sun.position.copy(dir.clone().multiplyScalar(4000));
  sun.castShadow = true;
  const span = Math.max(W, H) * 0.6;
  sun.shadow.mapSize.set(4096, 4096);
  Object.assign(sun.shadow.camera, { left: -span, right: span, top: span, bottom: -span, near: 10, far: 9000 });
  sun.shadow.radius = L.morbidezza ?? 14;
  sun.shadow.blurSamples = 24;
  sun.shadow.bias = -0.0002;
  scene.add(sun, sun.target);

  const catcher = new T.Mesh(new T.PlaneGeometry(W * 3, H * 3), new T.ShadowMaterial({ opacity: L.ombra ?? 0.32 }));
  catcher.position.z = cfg.pianoZ ?? -((cfg.regge?.[0]?.w || 60) * 0.0763) / 2 - 0.5;
  catcher.receiveShadow = true;
  scene.add(catcher);

  const normal = strapNormalMap();

  function strapMesh({ len, w, tinta = 'rossa', stampa = '', passo = 400, stampaX0 = 0, inchiostro }) {
    const t = w * 0.0763;
    const colore = TINTE[tinta] || tinta;
    const k = Math.min(2, 8000 / len);
    const map = strapColorMap({ len, w, colore, stampa, passo, x0: stampaX0, k, inchiostro, rigatura: tinta === 'acciaio' });
    const n = normal.clone();
    n.needsUpdate = true;
    n.repeat.set((2.6 * len) / w, 4.2); // goffratura fine, come la reggia vera vista da vicino
    const acciaio = tinta === 'acciaio';
    if (acciaio) n.repeat.set((14 * len) / w, 1); // acciaio: rigatura fine di laminazione, niente rombi
    const top = acciaio
      ? new T.MeshPhysicalMaterial({ map, roughness: 0.38, metalness: 0.85, normalMap: n, normalScale: new T.Vector2(0.06, 0.06), envMapIntensity: 0.9 })
      : new T.MeshPhysicalMaterial({
          map, roughness: 0.46, metalness: 0,
          // reggiaSatinata: niente velo lucido quando la camera è inclinata (i sigilli prendono luce, la reggia resta piena)
          clearcoat: cfg.reggiaSatinata ? 0 : 0.25, clearcoatRoughness: 0.32,
          normalMap: n, normalScale: new T.Vector2(0.22, 0.22), envMapIntensity: cfg.reggiaSatinata ? 0.12 : 0.45,
        });
    const side = new T.MeshPhysicalMaterial({ color: colore, roughness: 0.5, envMapIntensity: 0.4 });
    const g = new T.BoxGeometry(len, w, t);
    const m = new T.Mesh(g, [side, side, side, side, top, side]);
    m.castShadow = true;
    m.receiveShadow = true;
    return { m, t };
  }

  function sealMesh({ len, w, marchio = true, testo = null, seed = 7 }) {
    const t = w * 0.0763;
    const h = w * 1.14;
    const tex = sealTextures({ ratio: len / h, W: cfg.risoluzioneSigillo || 1536, marchio, testo, seed, colonne: Math.max(6, Math.round((12 * len) / h / 2.02)) });
    const mat = new T.MeshStandardMaterial({
      map: tex.map, normalMap: tex.normal, normalScale: new T.Vector2(0.9, 0.9), roughnessMap: tex.rm, metalnessMap: tex.rm,
      metalness: 1, roughness: 1, envMapIntensity: cfg.lucentezzaSigillo ?? 1.05, side: T.DoubleSide,
    });
    const g = sweepStraight(len, sealProfile(w, t, h), t, 160);
    const m = new T.Mesh(g, mat);
    m.castShadow = true;
    m.receiveShadow = true;
    return m;
  }

  for (const r of cfg.regge || []) {
    const len = r.x1 - r.x0;
    const { m } = strapMesh({ ...r, len, stampaX0: r.stampaX0 ?? r.x0 });
    const [x, y] = P((r.x0 + r.x1) / 2, r.y);
    m.position.set(x, y, r.z || 0);
    if (r.angolo) {
      // rotazione attorno al centro del pezzo
      m.rotation.z = (-r.angolo * Math.PI) / 180;
    }
    scene.add(m);
  }

  for (const s of cfg.sigilli || []) {
    const w = s.w;
    const t = w * 0.0763;
    const grp = new T.Group();
    const seal = sealMesh(s);
    grp.add(seal);
    // capo sovrapposto: secondo strato di reggia dentro il sigillo, che esce da un lato
    if (s.capo) {
      const sgn = s.capo === 'destra' ? 1 : -1;
      const out = s.capoLen ?? w * 0.6;
      const inner = s.len * 0.42;
      const len = inner + out;
      const { m } = strapMesh({ len, w, tinta: s.tinta, stampa: s.stampa || '', passo: s.passo || 400, stampaX0: 0 });
      m.position.set(sgn * (s.len / 2 + out - len / 2), 0, t * 1.02);
      grp.add(m);
    }
    const [x, y] = P(s.x, s.y);
    grp.position.set(x, y, s.z || 0);
    if (s.angolo) grp.rotation.z = (-s.angolo * Math.PI) / 180;
    scene.add(grp);
  }

  if (cfg.pacco) {
    aggiungiPacco(scene, cfg.pacco, P);
    // le regge del pacco scendono lungo i quattro fianchi
    const { x, y, lato, altezza, angolo = 0, reggia = {} } = cfg.pacco;
    const w = reggia.w || 50;
    const grp = new T.Group();
    const [X, Y] = P(x, y);
    grp.position.set(X, Y, 0);
    grp.rotation.z = (-angolo * Math.PI) / 180;
    const tt = w * 0.0763;
    for (const [dx, dy, rotZ] of [[1, 0, 0], [-1, 0, 0], [0, 1, Math.PI / 2], [0, -1, Math.PI / 2]]) {
      const { m } = strapMesh({ len: altezza + tt, w, tinta: reggia.tinta || 'rossa' });
      const inner = new T.Group();
      m.rotation.y = Math.PI / 2;
      inner.add(m);
      inner.rotation.z = rotZ;
      inner.position.set(dx * (lato / 2 + tt / 2 + 0.3), dy * (lato / 2 + tt / 2 + 0.3), -altezza / 2 + tt / 2);
      grp.add(inner);
    }
    scene.add(grp);
  }

  renderer.render(scene, cam);

  // riduzione 2× in alta qualità (supersampling)
  const [out, octx] = canvas(OW, OH);
  octx.imageSmoothingEnabled = true;
  octx.imageSmoothingQuality = 'high';
  octx.drawImage(renderer.domElement, 0, 0, OW, OH);
  return out.toDataURL('image/png');
}

/* Scatola di cartone ondulato avana vista dall'alto (lembi chiusi al centro). */
function aggiungiPacco(scene, p, P) {
  const { x, y, lato, altezza, angolo = 0 } = p;
  const S = 1024;
  const r = rng(5);
  const [c, ctx] = canvas(S, S);
  ctx.fillStyle = '#BE925F';
  ctx.fillRect(0, 0, S, S);
  // cartone avana: grana fine a puntini, fibre corte appena visibili, variazioni di tono morbide
  const img = ctx.getImageData(0, 0, S, S);
  for (let i = 0; i < img.data.length; i += 4) {
    const n = (r() - 0.5) * 26;
    img.data[i] += n; img.data[i + 1] += n * 0.9; img.data[i + 2] += n * 0.75;
  }
  ctx.putImageData(img, 0, 0);
  for (let i = 0; i < 2600; i++) {
    const fx = r() * S, fy = r() * S, l = 2 + r() * 7, a = r() * Math.PI;
    ctx.strokeStyle = r() > 0.5 ? `rgba(95,62,30,${0.06 + r() * 0.07})` : `rgba(240,212,170,${0.06 + r() * 0.07})`;
    ctx.lineWidth = 0.5 + r() * 0.6;
    ctx.beginPath(); ctx.moveTo(fx, fy); ctx.lineTo(fx + Math.cos(a) * l, fy + Math.sin(a) * l); ctx.stroke();
  }
  for (let i = 0; i < 40; i++) {
    const gx = r() * S, gy = r() * S, gr = 80 + r() * 220;
    const g = ctx.createRadialGradient(gx, gy, 0, gx, gy, gr);
    const dark = r() > 0.55;
    g.addColorStop(0, dark ? 'rgba(120,80,40,0.06)' : 'rgba(225,192,148,0.06)');
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g; ctx.fillRect(0, 0, S, S);
  }
  // segni di uso: un graffio leggero e una piccola ammaccatura su un angolo
  ctx.strokeStyle = 'rgba(80,50,22,0.12)'; ctx.lineWidth = 1.2;
  ctx.beginPath(); ctx.moveTo(S * 0.66, S * 0.18); ctx.lineTo(S * 0.8, S * 0.24); ctx.stroke();
  const am = ctx.createRadialGradient(S * 0.06, S * 0.94, 0, S * 0.06, S * 0.94, 60);
  am.addColorStop(0, 'rgba(70,44,20,0.14)'); am.addColorStop(1, 'rgba(70,44,20,0)');
  ctx.fillStyle = am; ctx.fillRect(0, S * 0.8, S * 0.25, S * 0.2);
  // linea dei lembi al centro (orizzontale nella texture)
  ctx.fillStyle = 'rgba(60,38,18,0.55)';
  ctx.fillRect(0, S / 2 - 1.5, S, 3);
  ctx.fillStyle = 'rgba(255,235,205,0.25)';
  ctx.fillRect(0, S / 2 + 1.5, S, 1.5);
  // cordonature delle pieghe vicino ai bordi
  ctx.fillStyle = 'rgba(80,52,24,0.18)';
  for (const q of [10, S - 13]) { ctx.fillRect(q, 0, 3, S); ctx.fillRect(0, q, S, 3); }
  const map = new T.CanvasTexture(c);
  map.colorSpace = T.SRGBColorSpace;
  map.anisotropy = 8;
  const top = new T.MeshStandardMaterial({ map, roughness: 0.9, metalness: 0, envMapIntensity: 0.6 });
  const side = new T.MeshStandardMaterial({ map, color: 0xd8c4a8, roughness: 0.92, envMapIntensity: 0.5 });
  const box = new T.Mesh(new T.BoxGeometry(lato, lato, altezza, 8, 8, 2), [side, side, side, side, top, side]);
  const [X, Y] = P(x, y);
  box.position.set(X, Y, -altezza / 2 - 0.5);
  box.rotation.z = (-angolo * Math.PI) / 180;
  box.castShadow = true;
  box.receiveShadow = true;
  scene.add(box);
}
