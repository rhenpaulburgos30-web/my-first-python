// Usage: node render.js <ep> <outdir> [t1,t2,...]
// With times: writes still PNGs for checking. Without: writes every frame at 30fps.
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const [ep, out, times] = [Number(process.argv[2]), process.argv[3], process.argv[4]];
const DUR = { 1: 9, 2: 11 }[ep], FPS = 30;

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.goto('file://' + path.join(__dirname, 'kama.html'));
  await page.evaluate(() => document.fonts.ready);
  fs.mkdirSync(out, { recursive: true });
  const ts = times ? times.split(',').map(Number) : [...Array(DUR * FPS).keys()].map(i => i / FPS);
  for (let i = 0; i < ts.length; i++) {
    const url = await page.evaluate(([e, t]) => window.frame(e, t), [ep, ts[i]]);
    const name = times ? `t${ts[i]}.png` : `f${String(i).padStart(4, '0')}.png`;
    fs.writeFileSync(path.join(out, name), Buffer.from(url.split(',')[1], 'base64'));
  }
  await browser.close();
})();
