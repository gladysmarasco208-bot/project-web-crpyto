const puppeteer = require('puppeteer');
const path = require('path');

(async () => {
  const browser = await puppeteer.launch({ headless: 'new' });
  const page = await browser.newPage();
  const filePath = 'file:///' + path.resolve(__dirname, 'index.html').replace(/\\/g, '/');

  // ── Desktop fullpage ──────────────────────────────────
  await page.setViewport({ width: 1440, height: 900, deviceScaleFactor: 1.5 });
  await page.goto(filePath, { waitUntil: 'networkidle0', timeout: 30000 });
  await new Promise(r => setTimeout(r, 800));

  // Scroll through the entire page to trigger IntersectionObserver animations
  await page.evaluate(async () => {
    await new Promise(resolve => {
      const step = 300;
      let pos = 0;
      const total = document.body.scrollHeight;
      const timer = setInterval(() => {
        window.scrollTo(0, pos);
        pos += step;
        if (pos >= total) {
          clearInterval(timer);
          window.scrollTo(0, 0);
          resolve();
        }
      }, 30);
    });
  });
  await new Promise(r => setTimeout(r, 600));

  await page.screenshot({
    path: path.join(__dirname, 'screenshots', '2026-04-21_v2-desktop-full.png'),
    fullPage: true
  });
  console.log('✅ Desktop fullpage');

  // ── Desktop hero viewport ─────────────────────────────
  await page.evaluate(() => window.scrollTo(0, 0));
  await new Promise(r => setTimeout(r, 300));
  await page.screenshot({
    path: path.join(__dirname, 'screenshots', '2026-04-21_v2-hero.png'),
    fullPage: false
  });
  console.log('✅ Desktop hero');

  // ── Mobile fullpage ───────────────────────────────────
  await page.setViewport({ width: 390, height: 844, deviceScaleFactor: 2 });
  await page.goto(filePath, { waitUntil: 'networkidle0', timeout: 30000 });
  await new Promise(r => setTimeout(r, 800));
  await page.evaluate(async () => {
    await new Promise(resolve => {
      const step = 250;
      let pos = 0;
      const total = document.body.scrollHeight;
      const timer = setInterval(() => {
        window.scrollTo(0, pos);
        pos += step;
        if (pos >= total) {
          clearInterval(timer);
          window.scrollTo(0, 0);
          resolve();
        }
      }, 30);
    });
  });
  await new Promise(r => setTimeout(r, 400));
  await page.screenshot({
    path: path.join(__dirname, 'screenshots', '2026-04-21_v2-mobile-full.png'),
    fullPage: true
  });
  console.log('✅ Mobile fullpage');

  await browser.close();
  console.log('Done!');
})();
