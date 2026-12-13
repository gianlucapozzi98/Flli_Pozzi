// Export social graphics from HTML to PNG at exactly 1080x1350 (device scale factor 1).
// Usage: node social/tools/render.js <file.html> [...]
// A file whose <body data-slides="N"> is N*1080 wide is a panoramic carousel:
// it is cut into slide-01.png ... slide-NN.png. Otherwise it is exported as post.png.
const { chromium } = require('playwright');
const path = require('path');

(async () => {
  const browser = await chromium.launch();
  for (const file of process.argv.slice(2)) {
    const abs = path.resolve(file);
    const page = await browser.newPage({ viewport: { width: 1080, height: 1350 }, deviceScaleFactor: 1 });
    await page.goto('file://' + abs);
    const n = Number(await page.evaluate(() => document.body.dataset.slides || 0));
    if (n) await page.setViewportSize({ width: 1080 * n, height: 1350 });
    await page.evaluate(() => document.fonts.ready);
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(300);
    const dir = path.dirname(abs);
    if (!n) {
      await page.screenshot({ path: path.join(dir, 'post.png'), clip: { x: 0, y: 0, width: 1080, height: 1350 } });
      console.log('ok', path.join(dir, 'post.png'));
    } else {
      await page.screenshot({ path: path.join(dir, 'panorama.png'), clip: { x: 0, y: 0, width: 1080 * n, height: 1350 } });
      for (let i = 0; i < n; i++) {
        const out = path.join(dir, `slide-${String(i + 1).padStart(2, '0')}.png`);
        await page.screenshot({ path: out, clip: { x: 1080 * i, y: 0, width: 1080, height: 1350 } });
        console.log('ok', out);
      }
    }
    await page.close();
  }
  await browser.close();
})();
