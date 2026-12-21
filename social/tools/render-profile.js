// Export an Instagram profile picture from HTML at 1080x1080 (DPR 1) as profile.png,
// plus profile-preview.png showing the circular crop Instagram applies.
// Usage: node social/tools/render-profile.js <file.html> [...]
const { chromium } = require('playwright');
const path = require('path');
(async () => {
  const browser = await chromium.launch();
  for (const file of process.argv.slice(2)) {
    const abs = path.resolve(file);
    const dir = path.dirname(abs);
    const base = path.basename(abs, '.html');
    const page = await browser.newPage({ viewport: { width: 1080, height: 1080 }, deviceScaleFactor: 1 });
    await page.goto('file://' + abs);
    await page.evaluate(() => document.fonts.ready);
    await page.waitForLoadState('networkidle');
    const out = path.join(dir, base + '.png');
    await page.screenshot({ path: out, clip: { x: 0, y: 0, width: 1080, height: 1080 } });
    await page.evaluate(() => { document.documentElement.style.background = '#9aa0a6'; document.body.style.clipPath = 'circle(540px at 540px 540px)'; });
    await page.screenshot({ path: path.join(dir, base + '-cerchio.png'), clip: { x: 0, y: 0, width: 1080, height: 1080 } });
    console.log('ok', out);
    await page.close();
  }
  await browser.close();
})();
