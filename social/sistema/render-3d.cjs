// Render degli oggetti 3D (reggia, sigilli, pacco) in PNG trasparenti.
// Uso: node render-3d.cjs <scene.json> <cartella-uscita>
// scene.json = { "nome-file": { W, H, regge: [...], sigilli: [...], ... }, ... }
const { chromium } = require('playwright');
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');

const ROOT = path.resolve(__dirname, '..'); // cartella social/
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.woff2': 'font/woff2', '.png': 'image/png', '.jpg': 'image/jpeg', '.css': 'text/css' };

(async () => {
  const [, , scenesFile, outDir] = process.argv;
  const scenes = JSON.parse(fs.readFileSync(scenesFile, 'utf8'));
  const only = process.env.SOLO ? process.env.SOLO.split(',') : null;
  fs.mkdirSync(outDir, { recursive: true });
  const server = http.createServer((req, res) => {
    const f = path.join(ROOT, decodeURIComponent(req.url.split('?')[0]));
    if (!f.startsWith(ROOT) || !fs.existsSync(f)) { res.writeHead(404); return res.end(); }
    res.writeHead(200, { 'Content-Type': MIME[path.extname(f)] || 'application/octet-stream' });
    fs.createReadStream(f).pipe(res);
  });
  await new Promise((r) => server.listen(0, r));
  const port = server.address().port;
  const browser = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  for (const [name, cfg] of Object.entries(scenes)) {
    if (only && !only.includes(name)) continue;
    const page = await browser.newPage({ viewport: { width: 800, height: 600 } });
    const errs = [];
    page.on('pageerror', (e) => errs.push(String(e)));
    page.on('console', (m) => m.type() === 'error' && errs.push(m.text()));
    await page.goto(`http://localhost:${port}/sistema/studio/studio.html`);
    await page.waitForFunction(() => window.studioPronto === true, null, { timeout: 30000 }).catch(() => {});
    if (errs.length) { console.error(name, errs.join('\n')); process.exitCode = 1; await page.close(); continue; }
    const t0 = Date.now();
    const url = await page.evaluate((c) => window.renderStudio(c), cfg);
    fs.writeFileSync(path.join(outDir, name + '.png'), Buffer.from(url.split(',')[1], 'base64'));
    console.log('ok', name, cfg.W + '×' + cfg.H, ((Date.now() - t0) / 1000).toFixed(1) + 's', errs.join(' '));
    await page.close();
  }
  await browser.close();
  server.close();
})();
