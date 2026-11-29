// Esporta le slide di un post da una pagina HTML.
// Uso: node render.cjs <pagina.html> <numero-slide> <cartella-uscita> [<file-controllo-panoramica>]
// Una tavola larga N × 1080 px viene tagliata in N file 1080 × 1350 px: i raccordi tra slide restano esatti.
const { chromium } = require('playwright');
const { mkdirSync } = require('node:fs');
const { resolve, dirname } = require('node:path');

(async () => {

const [, , page, nArg, outDir, controllo] = process.argv;
const n = Number(nArg);
const W = 1080, H = 1350;
mkdirSync(outDir, { recursive: true });
const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: W * n, height: H }, deviceScaleFactor: 1 });
const p = await ctx.newPage();
const errors = [];
p.on('pageerror', (e) => errors.push(String(e)));
p.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
await p.goto('file://' + resolve(page));
await p.evaluate(async () => {
  await document.fonts.ready;
  await Promise.all([...document.images].map((i) => (i.complete ? 0 : new Promise((r) => (i.onload = i.onerror = r)))));
  await new Promise((r) => setTimeout(r, 300));
});
if (n === 1) {
  await p.screenshot({ path: `${outDir}/post.png`, clip: { x: 0, y: 0, width: W, height: H } });
} else {
  for (let i = 0; i < n; i++) {
    await p.screenshot({ path: `${outDir}/slide-${String(i + 1).padStart(2, '0')}.png`, clip: { x: i * W, y: 0, width: W, height: H } });
  }
  if (controllo) {
    mkdirSync(dirname(controllo), { recursive: true });
    await p.screenshot({ path: controllo, ...(controllo.endsWith('.jpg') ? { type: 'jpeg', quality: 95 } : {}), clip: { x: 0, y: 0, width: W * n, height: H } });
  }
}
if (errors.length) console.error('ERRORI NELLA PAGINA:\n' + errors.join('\n'));
await browser.close();
console.log('ok', page, n);
})();
