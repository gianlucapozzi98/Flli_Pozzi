// Export the simulated Instagram profile grid (feed-preview.html -> feed-preview.png).
// Usage: node social/tools/render-feed.js social/productions/batch-001/feed-preview.html
const { chromium } = require('playwright');
const path = require('path');

(async () => {
  const file = path.resolve(process.argv[2] || 'social/productions/batch-001/feed-preview.html');
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1080, height: 800 }, deviceScaleFactor: 1 });
  await page.goto('file://' + file);
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(300);
  const out = file.replace(/\.html$/, '.png');
  await page.locator('.phone').screenshot({ path: out });
  console.log('ok', out);
  await browser.close();
})();
