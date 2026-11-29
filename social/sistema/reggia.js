/* Reggia e sigillo visti dall'alto, disegnati in SVG.
   Elemento firma dei social Fratelli Pozzi, coerente con l'apertura del sito
   (reggia chiusa da un sigillo bulinato con l'"80" marcato al laser).

   reggia({ len, w, tinta, stampa, passo, capoSinistro, capoDestro }) → stringa SVG orizzontale len × w
   sigillo({ len, w, tinta, marchio, capo }) → stringa SVG (w = larghezza della reggia che chiude)
   Le coordinate sono in px; l'ombra si applica dal CSS (filter: drop-shadow). */

(function () {
  let uid = 0;
  const id = (p) => `${p}${++uid}`;

  const TINTE = {
    // reggia in polipropilene rossa (colore personalizzabile, come da catalogo)
    rossa: { scuro: '#7E0710', base: '#C80F1A', chiaro: '#F2545C', stampa: 'rgba(255,255,255,0.86)' },
    // reggia in poliestere verde, come quella dell'apertura del sito
    verde: { scuro: '#08482F', base: '#138A60', chiaro: '#5CCBA0', stampa: 'rgba(255,255,255,0.80)' },
  };

  function gradReggia(gid, t) {
    return `<linearGradient id="${gid}" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="${t.scuro}"/>
      <stop offset="0.07" stop-color="${t.base}"/>
      <stop offset="0.26" stop-color="${t.chiaro}" stop-opacity="0.95"/>
      <stop offset="0.40" stop-color="${t.base}"/>
      <stop offset="0.78" stop-color="${t.base}"/>
      <stop offset="0.93" stop-color="${t.scuro}" stop-opacity="0.9"/>
      <stop offset="1" stop-color="${t.scuro}"/>
    </linearGradient>`;
  }

  // Goffratura a rombi allungati, una decina sulla larghezza (come la normal map del sito)
  function goffratura(pid, w) {
    const ph = w / 9.5, pw = ph * 2.1;
    return `<pattern id="${pid}" width="${pw}" height="${ph}" patternUnits="userSpaceOnUse">
      <path d="M0 ${ph / 2} L${pw / 2} 0 L${pw} ${ph / 2} L${pw / 2} ${ph} Z" fill="none" stroke="rgba(255,255,255,0.16)" stroke-width="0.9"/>
      <path d="M0 ${ph / 2 + 0.9} L${pw / 2} 0.9 L${pw} ${ph / 2 + 0.9} L${pw / 2} ${ph + 0.9} Z" fill="none" stroke="rgba(0,0,0,0.16)" stroke-width="0.9"/>
    </pattern>`;
  }

  function corpoReggia(x, y, len, w, t, ids, capoSx, capoDx) {
    // capi tagliati leggermente obliqui, come un taglio con la cesoia
    const o = w * 0.12;
    const x0 = x, x1 = x + len;
    const d = `M${x0 + (capoSx ? o : 0)} ${y} L${x1 - (capoDx ? 0 : 0)} ${y} L${x1 - (capoDx ? o : 0)} ${y + w} L${x0} ${y + w} Z`;
    return `<path d="${d}" fill="url(#${ids.g})"/>
      <path d="${d}" fill="url(#${ids.p})"/>
      <path d="${d}" fill="url(#${ids.s})"/>
      <line x1="${x0}" y1="${y + 0.6}" x2="${x1}" y2="${y + 0.6}" stroke="rgba(255,255,255,0.22)" stroke-width="1.2"/>
      <line x1="${x0}" y1="${y + w - 0.6}" x2="${x1}" y2="${y + w - 0.6}" stroke="rgba(0,0,0,0.35)" stroke-width="1.2"/>`;
  }

  function lucentezza(sid) {
    // riflesso morbido lungo la reggia: plastica satinata
    return `<linearGradient id="${sid}" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#fff" stop-opacity="0"/>
      <stop offset="0.22" stop-color="#fff" stop-opacity="0.16"/>
      <stop offset="0.30" stop-color="#fff" stop-opacity="0.05"/>
      <stop offset="1" stop-color="#fff" stop-opacity="0"/>
    </linearGradient>`;
  }

  window.reggia = function ({ len, w, tinta = 'rossa', stampa = '', passo = null, offset = 0, capoSinistro = false, capoDestro = false, fontSize = null }) {
    const t = TINTE[tinta];
    const ids = { g: id('rg'), p: id('rp'), s: id('rs') };
    let testo = '';
    if (stampa) {
      const fs = fontSize || w * 0.4;
      const step = passo || fs * stampa.length * 0.52;
      const parti = [];
      // la stampa parte da "offset" (in coordinate della tavola) così continua identica fra le slide
      for (let x = -offset % step - step; x < len + step; x += step) {
        parti.push(`<text x="${x.toFixed(2)}" y="${(w / 2 + fs * 0.35).toFixed(2)}" font-family="BC" font-weight="600" font-size="${fs}" letter-spacing="${fs * 0.08}" fill="${t.stampa}">${stampa}</text>`);
      }
      const cid = id('rc');
      testo = `<clipPath id="${cid}"><rect x="0" y="0" width="${len}" height="${w}"/></clipPath><g clip-path="url(#${cid})" opacity="0.92">${parti.join('')}</g>`;
    }
    return `<svg xmlns="http://www.w3.org/2000/svg" width="${len}" height="${w}" viewBox="0 0 ${len} ${w}" overflow="visible">
      <defs>${gradReggia(ids.g, t)}${goffratura(ids.p, w)}${lucentezza(ids.s)}</defs>
      ${corpoReggia(0, 0, len, w, t, ids, capoSinistro, capoDestro)}
      ${testo}
    </svg>`;
  };

  /* Sigillo zincato bulinato chiuso sulla reggia, visto dall'alto.
     len = lunghezza lungo la reggia; l'altezza avvolge i bordi della reggia (w × 1.16).
     capo: 'destra' | 'sinistra' | null → da che lato sporge il capo sovrapposto della reggia. */
  window.sigillo = function ({ len, w, tinta = 'rossa', marchio = null, capo = 'destra', capoLen = null, bollini = 7 }) {
    const t = TINTE[tinta];
    const h = w * 1.16;
    const pad = w * 0.9; // spazio per il capo sovrapposto
    const W = len + pad * 2, H = h;
    const sx = pad, sy = 0;
    const g = id('sg'), b = id('sb'), m = id('sm'), cl = id('sc'), dg = id('sd'), rid = { g: id('rg'), p: id('rp'), s: id('rs') };
    const cLen = capoLen || w * 0.62;

    // capo sovrapposto: un pezzo di reggia sopra a quella sotto, che esce dal sigillo
    let capoSvg = '';
    if (capo) {
      const ry = (h - w) / 2;
      const x = capo === 'destra' ? sx + len - 4 : sx - cLen + 4;
      capoSvg = `<g style="filter: drop-shadow(${capo === 'destra' ? 3 : -3}px 2px 2px rgba(0,0,0,0.45))">
          <svg x="${x}" y="${ry}" width="${cLen}" height="${w}" overflow="visible">${corpoReggia(0, 0, cLen, w, t, rid, capo !== 'destra', capo === 'destra')}</svg>
        </g>`;
    }

    // bollini (bulinatura): due file sfalsate lungo il sigillo
    const r = h * 0.07;
    const dots = [];
    const n = bollini;
    for (let row = 0; row < 2; row++) {
      const yy = sy + h * (row === 0 ? 0.3 : 0.7);
      const count = row === 0 ? n : n - 1;
      const stepX = (len - h * 0.36) / (n - 1);
      for (let i = 0; i < count; i++) {
        const xx = sx + h * 0.18 + stepX * i + (row === 1 ? stepX / 2 : 0);
        dots.push(`<circle cx="${(xx - r * 0.12).toFixed(2)}" cy="${(yy - r * 0.12).toFixed(2)}" r="${(r * 1.12).toFixed(2)}" fill="rgba(255,255,255,0.55)"/>`);
        dots.push(`<circle cx="${xx.toFixed(2)}" cy="${yy.toFixed(2)}" r="${r.toFixed(2)}" fill="url(#${dg})"/>`);
      }
    }

    // marcatura laser al centro (usa l'alfa dell'immagine come maschera)
    let laser = '';
    if (marchio) {
      const mh = h * 0.78, mw = mh * (marchio.ratio || 1.094);
      const mx = sx + (len - mw) / 2, my = sy + (h - mh) / 2;
      laser = `<mask id="${m}" style="mask-type:alpha" maskUnits="userSpaceOnUse" x="${mx}" y="${my}" width="${mw}" height="${mh}">
          <image href="${marchio.src}" x="${mx}" y="${my}" width="${mw}" height="${mh}" preserveAspectRatio="xMidYMid meet"/>
        </mask>
        <rect x="${mx}" y="${my}" width="${mw}" height="${mh}" fill="#2A3036" opacity="0.74" mask="url(#${m})"/>
        <rect x="${mx + 0.8}" y="${my + 0.9}" width="${mw}" height="${mh}" fill="#ffffff" opacity="0.22" mask="url(#${m})" style="mix-blend-mode:screen"/>`;
      // i bollini lasciano spazio alla marcatura
      dots.length = 0;
      const stepX = h * 0.2;
      for (const side of [-1, 1]) {
        for (let k = 0; k < 2; k++) {
          for (const yy of [0.3, 0.7]) {
            const xx = sx + len / 2 + side * (mw / 2 + h * 0.16 + k * stepX + (yy === 0.7 ? stepX / 2 : 0));
            if (xx < sx + h * 0.12 || xx > sx + len - h * 0.12) continue;
            dots.push(`<circle cx="${(xx - r * 0.12).toFixed(2)}" cy="${(sy + h * yy - r * 0.12).toFixed(2)}" r="${(r * 1.12).toFixed(2)}" fill="rgba(255,255,255,0.55)"/>`);
            dots.push(`<circle cx="${xx.toFixed(2)}" cy="${(sy + h * yy).toFixed(2)}" r="${r.toFixed(2)}" fill="url(#${dg})"/>`);
          }
        }
      }
    }

    return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" overflow="visible" data-pad="${pad}">
      <defs>
        ${gradReggia(rid.g, t)}${goffratura(rid.p, w)}${lucentezza(rid.s)}
        <linearGradient id="${g}" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#5E656C"/>
          <stop offset="0.06" stop-color="#A9B0B6"/>
          <stop offset="0.14" stop-color="#E9ECEF"/>
          <stop offset="0.30" stop-color="#D5DADE"/>
          <stop offset="0.52" stop-color="#C3C9CE"/>
          <stop offset="0.74" stop-color="#D9DDE1"/>
          <stop offset="0.88" stop-color="#ECEFF1"/>
          <stop offset="0.95" stop-color="#9AA1A8"/>
          <stop offset="1" stop-color="#555C63"/>
        </linearGradient>
        <linearGradient id="${b}" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stop-color="#000" stop-opacity="0.22"/>
          <stop offset="0.04" stop-color="#000" stop-opacity="0"/>
          <stop offset="0.5" stop-color="#fff" stop-opacity="0.10"/>
          <stop offset="0.96" stop-color="#000" stop-opacity="0"/>
          <stop offset="1" stop-color="#000" stop-opacity="0.22"/>
        </linearGradient>
        <linearGradient id="${dg}" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#5A6168"/>
          <stop offset="0.45" stop-color="#9DA4AA"/>
          <stop offset="1" stop-color="#F7F9FA"/>
        </linearGradient>
        <filter id="${cl}" x="0" y="0" width="1" height="1">
          <feTurbulence type="fractalNoise" baseFrequency="0.004 0.9" numOctaves="2" seed="7" result="n"/>
          <feColorMatrix in="n" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 0.16 0"/>
        </filter>
      </defs>
      ${capoSvg}
      <g style="filter: drop-shadow(0 ${h * 0.05}px ${h * 0.06}px rgba(0,0,0,0.42))">
        <rect x="${sx}" y="${sy}" width="${len}" height="${h}" rx="${h * 0.045}" fill="url(#${g})"/>
      </g>
      <rect x="${sx}" y="${sy}" width="${len}" height="${h}" rx="${h * 0.045}" fill="url(#${b})"/>
      <rect x="${sx}" y="${sy}" width="${len}" height="${h}" rx="${h * 0.045}" filter="url(#${cl})"/>
      <line x1="${sx + 2}" y1="${sy + h * 0.115}" x2="${sx + len - 2}" y2="${sy + h * 0.115}" stroke="rgba(255,255,255,0.55)" stroke-width="1"/>
      <line x1="${sx + 2}" y1="${sy + h * 0.9}" x2="${sx + len - 2}" y2="${sy + h * 0.9}" stroke="rgba(40,45,50,0.35)" stroke-width="1"/>
      ${dots.join('')}
      ${laser}
    </svg>`;
  };
})();
