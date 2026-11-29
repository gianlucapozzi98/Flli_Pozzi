/* Materiali di reggia e sigillo: stessi procedimenti dell'apertura del sito
   (nextjs-site/components/home/GlobeHero.tsx), resi parametrici per i render dei social. */
import * as T from 'three';

export function canvas(w, h) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return [c, c.getContext('2d', { willReadFrequently: true })];
}

export function rng(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

export function normalFromHeight(src, strength, wrap) {
  const { width: w, height: h, data } = src;
  const [c, ctx] = canvas(w, h);
  const out = ctx.createImageData(w, h);
  const H = (x, y) => {
    if (wrap) { x = (x + w) % w; y = (y + h) % h; } else { x = Math.min(Math.max(x, 0), w - 1); y = Math.min(Math.max(y, 0), h - 1); }
    return data[(y * w + x) * 4] / 255;
  };
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const dx = (H(x + 1, y) - H(x - 1, y)) * strength;
      const dy = (H(x, y + 1) - H(x, y - 1)) * strength;
      const len = Math.hypot(dx, dy, 1);
      const i = (y * w + x) * 4;
      out.data[i] = ((-dx / len) * 0.5 + 0.5) * 255;
      out.data[i + 1] = ((dy / len) * 0.5 + 0.5) * 255;
      out.data[i + 2] = ((1 / len) * 0.5 + 0.5) * 255;
      out.data[i + 3] = 255;
    }
  }
  ctx.putImageData(out, 0, 0);
  return c;
}

/* Goffratura a rombi della reggia */
export function strapNormalMap() {
  const S = 64;
  const [, ctx] = canvas(S, S);
  const img = ctx.createImageData(S, S);
  const tri = (v) => Math.abs(((v % 16) + 16) % 16 - 8) / 8;
  for (let y = 0; y < S; y++) {
    for (let x = 0; x < S; x++) {
      const h = Math.min(tri(x + y), tri(x - y));
      const v = Math.round(255 * Math.min(1, h * 1.6));
      const i = (y * S + x) * 4;
      img.data[i] = img.data[i + 1] = img.data[i + 2] = v;
      img.data[i + 3] = 255;
    }
  }
  const tex = new T.CanvasTexture(normalFromHeight(img, 2.2, true));
  tex.wrapS = tex.wrapT = T.RepeatWrapping;
  tex.colorSpace = T.NoColorSpace;
  return tex;
}

/* Colore della reggia con l'eventuale stampa continua ("FRATELLI POZZI · DAL 1947 ·").
   x0 = posizione del pezzo nella tavola, così la stampa continua identica fra pezzi e slide. */
export function strapColorMap({ len, w, colore, stampa, passo, x0 = 0, k = 2, inchiostro = 'rgba(255,255,255,0.9)', rigatura = false }) {
  const W = Math.round(len * k), H = Math.round(w * k);
  const [c, ctx] = canvas(W, H);
  ctx.fillStyle = colore;
  ctx.fillRect(0, 0, W, H);
  if (rigatura) {
    // acciaio laminato: righe sottili lungo la reggia, chiaro-scure, e bordi appena più lucidi
    const rr = rng(23);
    for (let y = 0; y < H; y += 1) {
      const v = (rr() - 0.5) * 0.22;
      ctx.fillStyle = v > 0 ? `rgba(255,255,255,${v})` : `rgba(0,0,0,${-v})`;
      ctx.fillRect(0, y, W, 1);
    }
    const g = ctx.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, 'rgba(255,255,255,0.18)'); g.addColorStop(0.12, 'rgba(255,255,255,0)');
    g.addColorStop(0.88, 'rgba(255,255,255,0)'); g.addColorStop(1, 'rgba(255,255,255,0.14)');
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  }
  if (stampa) {
    const fs = w * 0.4 * k;
    ctx.font = `600 ${fs}px BC`;
    ctx.fillStyle = inchiostro;
    ctx.textBaseline = 'middle';
    if ('letterSpacing' in ctx) ctx.letterSpacing = `${fs * 0.08}px`;
    const step = passo * k;
    const start = -((x0 * k) % step) - step;
    for (let x = start; x < W + step; x += step) ctx.fillText(stampa, x, H / 2 + fs * 0.04);
    // inchiostro non perfetto: piccole lacune casuali
    const r = rng(11);
    const d = ctx.getImageData(0, 0, W, H);
    for (let i = 0; i < d.data.length; i += 4) {
      const n = (r() - 0.5) * 10;
      d.data[i] += n; d.data[i + 1] += n; d.data[i + 2] += n;
    }
    ctx.putImageData(d, 0, 0);
  }
  const tex = new T.CanvasTexture(c);
  tex.colorSpace = T.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

/* Marcatura laser dell'80 con corona d'alloro, disegnata come sul sito */
export function laserMark(W, H) {
  const cx = W / 2, cy = H / 2;
  const U = H * 0.385;
  const Hd = U * 1.12;
  const s = Hd * 0.155;
  const Rw = U * 0.86;
  const ring = (c, x, y, rx, ry) => { c.beginPath(); c.ellipse(x, y, rx - s / 2, ry - s / 2, 0, 0, Math.PI * 2); c.stroke(); };
  const leaf = (c, x, y, ang, L) => {
    c.save(); c.translate(x, y); c.rotate(ang); c.beginPath(); c.moveTo(0, 0);
    c.quadraticCurveTo(L * 0.5, -L * 0.36, L, 0); c.quadraticCurveTo(L * 0.5, L * 0.36, 0, 0); c.fill(); c.restore();
  };
  const branch = (c) => {
    c.lineWidth = U * 0.04; c.lineCap = 'round';
    c.beginPath(); c.arc(cx, cy, Rw, Math.PI / 2 - 0.14, Math.PI / 2 + 2.62); c.stroke();
    const n = 9;
    for (let i = 0; i < n; i++) {
      const th = 0.36 + (i * 2.3) / (n - 1);
      const L = U * 0.24 * (1 - (i / (n - 1)) * 0.3);
      const tang = Math.atan2(-Math.sin(th), -Math.cos(th));
      const at = (t) => [cx - Rw * Math.sin(t), cy + Rw * Math.cos(t)];
      const [ox, oy] = at(th); leaf(c, ox, oy, tang - 0.62, L);
      const [ix, iy] = at(th + 0.09); leaf(c, ix, iy, tang + 0.62, L * 0.86);
    }
    const [tx, ty] = [cx - Rw * Math.sin(2.74), cy + Rw * Math.cos(2.74)];
    leaf(c, tx, ty, Math.atan2(-Math.sin(2.74), -Math.cos(2.74)), U * 0.17);
  };
  const draw = (c) => {
    c.save(); c.strokeStyle = c.fillStyle; branch(c); c.translate(2 * cx, 0); c.scale(-1, 1); branch(c); c.restore();
    c.save(); c.strokeStyle = c.fillStyle; c.lineWidth = s;
    const x8 = cx - U * 0.31, lowH = Hd * 0.56, upH = Hd * 0.47;
    ring(c, x8, cy + Hd / 2 - lowH / 2, U * 0.27, lowH / 2);
    ring(c, x8, cy - Hd / 2 + upH / 2, U * 0.23, upH / 2);
    ring(c, cx + U * 0.31, cy, U * 0.29, Hd / 2);
    c.restore();
  };
  return { x0: cx - U * 1.06, x1: cx + U * 1.06, draw };
}

/* Marcatura laser di testo (una o due righe, Barlow Condensed 800), centrata sul sigillo */
export function textMark(W, H, righe) {
  const [, mctx] = canvas(8, 8);
  const fs = H * (righe.length > 1 ? 0.3 : 0.42);
  mctx.font = `800 ${fs}px BC`;
  const larg = Math.max(...righe.map((r) => mctx.measureText(r).width));
  const cx = W / 2, cy = H / 2;
  const draw = (c) => {
    c.save();
    c.font = `800 ${fs}px BC`;
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    const lh = fs * 0.98;
    righe.forEach((r, i) => c.fillText(r, cx, cy + (i - (righe.length - 1) / 2) * lh + fs * 0.04));
    c.restore();
  };
  return { x0: cx - larg / 2, x1: cx + larg / 2, draw };
}

/* Sigillo zincato bulinato: fiori di zincatura, grana, bollini punzonati e (facoltativa) marcatura laser */
export function sealTextures({ ratio, W = 1024, marchio = true, testo = null, seed = 7, colonne = 12 }) {
  const Hh = Math.round(W / ratio);
  const rand = rng(seed);
  const SW = 256, SH = Math.max(8, Math.round((SW * Hh) / W));
  const [sc, sctx] = canvas(SW, SH);
  const seeds = Array.from({ length: 46 }, () => ({ x: rand() * SW, y: rand() * SH, b: (rand() - 0.5) * 0.16, a: rand() * Math.PI }));
  const simg = sctx.createImageData(SW, SH);
  for (let y = 0; y < SH; y++) {
    for (let x = 0; x < SW; x++) {
      let best = 1e9, s = seeds[0];
      for (const p of seeds) { const d = (p.x - x) ** 2 + (p.y - y) ** 2; if (d < best) { best = d; s = p; } }
      const dir = Math.cos(s.a) * (x - s.x) + Math.sin(s.a) * (y - s.y);
      const v = 0.72 + s.b * 0.7 + dir * 0.001;
      const i = (y * SW + x) * 4;
      simg.data[i] = 255 * v * 0.97; simg.data[i + 1] = 255 * v * 0.99; simg.data[i + 2] = 255 * v; simg.data[i + 3] = 255;
    }
  }
  sctx.putImageData(simg, 0, 0);
  const [cc, cctx] = canvas(W, Hh);
  cctx.imageSmoothingEnabled = true;
  cctx.drawImage(sc, 0, 0, W, Hh);
  const g = cctx.getImageData(0, 0, W, Hh);
  for (let i = 0; i < g.data.length; i += 4) { const n = (rand() - 0.5) * 18; g.data[i] += n; g.data[i + 1] += n; g.data[i + 2] += n; }
  cctx.putImageData(g, 0, 0);

  const [, hctx] = canvas(W, Hh);
  hctx.fillStyle = 'rgb(140,140,140)';
  hctx.fillRect(0, 0, W, Hh);
  const dimpleR = Hh * 0.0253; // come sul sito (W 1024, rapporto 2,3 : 1,14)
  const rows = [0.19, 0.35, 0.5, 0.65, 0.81];
  const cols = colonne;
  if (testo) marchio = true;
  const mark = testo ? textMark(W, Hh, testo) : laserMark(W, Hh);
  const clear = Hh * 0.07;
  rows.forEach((v, ri) => {
    const off = ri % 2 ? 0.5 : 0;
    for (let k = 0; k < cols - (off ? 1 : 0); k++) {
      const x = (0.07 + ((k + off) * 0.86) / (cols - 1)) * W + (rand() - 0.5) * 3;
      if (marchio && x > mark.x0 - clear && x < mark.x1 + clear) continue;
      const y = (1 - v) * Hh + (rand() - 0.5) * 3;
      const r = dimpleR * (0.92 + rand() * 0.16);
      const grad = hctx.createRadialGradient(x, y, 0, x, y, r * 1.3);
      grad.addColorStop(0, 'rgb(50,50,50)'); grad.addColorStop(0.65, 'rgb(110,110,110)');
      grad.addColorStop(0.82, 'rgb(165,165,165)'); grad.addColorStop(1, 'rgb(140,140,140)');
      hctx.fillStyle = grad; hctx.beginPath(); hctx.arc(x, y, r * 1.3, 0, Math.PI * 2); hctx.fill();
      const cg = cctx.createRadialGradient(x - r * 0.3, y - r * 0.3, 0, x, y, r);
      cg.addColorStop(0, 'rgba(255,255,255,0.18)'); cg.addColorStop(0.6, 'rgba(40,46,52,0.22)'); cg.addColorStop(1, 'rgba(40,46,52,0)');
      cctx.fillStyle = cg; cctx.beginPath(); cctx.arc(x, y, r, 0, Math.PI * 2); cctx.fill();
    }
  });
  const [rc, rctx] = canvas(W, Hh);
  rctx.fillStyle = 'rgb(0,82,235)';
  rctx.fillRect(0, 0, W, Hh);
  if (marchio) {
    cctx.save(); cctx.shadowColor = 'rgba(96,74,48,0.55)'; cctx.shadowBlur = 16 * (W / 1024); cctx.fillStyle = 'rgba(96,74,48,0.18)'; mark.draw(cctx); cctx.restore();
    const [ec, ectx] = canvas(W, Hh);
    ectx.fillStyle = '#fff'; mark.draw(ectx);
    ectx.globalCompositeOperation = 'source-in'; ectx.fillStyle = 'rgb(46,49,54)'; ectx.fillRect(0, 0, W, Hh);
    ectx.globalCompositeOperation = 'source-atop';
    for (let y = 0; y < Hh; y += 3) { ectx.fillStyle = `rgba(150,156,164,${0.05 + rand() * 0.05})`; ectx.fillRect(0, y, W, 1); }
    cctx.drawImage(ec, 0, 0);
    hctx.save(); hctx.shadowColor = 'rgb(112,112,112)'; hctx.shadowBlur = 2; hctx.fillStyle = 'rgb(112,112,112)'; mark.draw(hctx); hctx.restore();
    rctx.fillStyle = 'rgb(0,158,105)'; mark.draw(rctx);
  }
  const edge = cctx.createLinearGradient(0, 0, 0, Hh);
  edge.addColorStop(0, 'rgba(30,36,42,0.3)'); edge.addColorStop(0.04, 'rgba(30,36,42,0)');
  edge.addColorStop(0.96, 'rgba(30,36,42,0)'); edge.addColorStop(1, 'rgba(30,36,42,0.3)');
  cctx.fillStyle = edge; cctx.fillRect(0, 0, W, Hh);

  const map = new T.CanvasTexture(cc); map.colorSpace = T.SRGBColorSpace; map.anisotropy = 8;
  const normal = new T.CanvasTexture(normalFromHeight(hctx.getImageData(0, 0, W, Hh), 6, false)); normal.colorSpace = T.NoColorSpace; normal.anisotropy = 8;
  const rm = new T.CanvasTexture(rc); rm.colorSpace = T.NoColorSpace; rm.anisotropy = 8;
  return { map, normal, rm };
}

/* Sezione del sigillo chiuso sulla reggia (come sul sito), per reggia larga w e spessa t */
export function sealProfile(w, t, sealH) {
  const dro = t * 2.3, dri = -t * 1.05, cr = t * 0.95, lip = w * 0.4, h = sealH / 2;
  const arc = (cx, cy, a0, a1) => Array.from({ length: 5 }, (_, i) => { const a = a0 + ((a1 - a0) * i) / 4; return [cx + cr * Math.cos(a), cy + cr * Math.sin(a)]; });
  const face = Array.from({ length: 7 }, (_, i) => [dro, -h + cr + ((2 * (h - cr)) * (i + 1)) / 8]);
  const p = [[dri, -h + lip], ...arc(dri + cr, -h + cr, Math.PI, Math.PI * 1.5), ...arc(dro - cr, -h + cr, Math.PI * 1.5, Math.PI * 2), ...face,
    ...arc(dro - cr, h - cr, 0, Math.PI / 2), ...arc(dri + cr, h - cr, Math.PI / 2, Math.PI), [dri, h - lip]];
  const v = p.map(([, y]) => (y + h) / sealH);
  v[0] = 0.035; v[v.length - 1] = 0.965;
  return { profile: p, v };
}

/* Profilo spazzato lungo una retta (asse x), con le estremità smussate del sigillo */
export function sweepStraight(len, prof, t, segs = 120) {
  const pos = [], uv = [], idx = [];
  const n = prof.profile.length;
  for (let i = 0; i <= segs; i++) {
    const u = i / segs;
    const x = -len / 2 + len * u;
    for (let k = 0; k < n; k++) {
      let [dr, y] = prof.profile[k];
      const e = Math.min(u, 1 - u) / 0.05;
      if (e < 1 && dr > 0) { const kk = (1 - e) * (1 - e); dr = dr - kk * t * 0.9; y = y * (1 - kk * 0.025); }
      pos.push(x, y, dr);
      uv.push(u, prof.v[k]);
    }
  }
  for (let i = 0; i < segs; i++) for (let k = 0; k < n - 1; k++) { const a = i * n + k, b = a + n; idx.push(a, b, a + 1, a + 1, b, b + 1); }
  const g = new T.BufferGeometry();
  g.setAttribute('position', new T.Float32BufferAttribute(pos, 3));
  g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}
