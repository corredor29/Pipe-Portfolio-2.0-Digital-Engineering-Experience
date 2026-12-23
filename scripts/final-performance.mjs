import { chromium } from '@playwright/test';

// Mide el inicio ya compilado: npm run build && npm run preview, y luego este script.
// Con "desktop" o "mobile" mide solo ese perfil.
const only = process.argv[2];
const url = 'http://127.0.0.1:4173/';
const LIMITS = { lcp: 2500, cls: 0.1, js: 170 };
const median = (values) => values.sort((a, b) => a - b)[1];
const browser = await chromium.launch();
let failed = false;
for (const mobile of [false, true]) {
  if (only && only !== (mobile ? 'mobile' : 'desktop')) continue;
  const runs = [];
  for (let run = 0; run < 3; run++) {
    const context = await browser.newContext({
      viewport: mobile
        ? { width: 390, height: 844 }
        : { width: 1440, height: 900 },
      deviceScaleFactor: mobile ? 3 : 1,
      isMobile: mobile,
      hasTouch: mobile,
    });
    const page = await context.newPage();
    const cdp = await context.newCDPSession(page);
    await cdp.send('Network.enable');
    await cdp.send('Network.setCacheDisabled', { cacheDisabled: true });
    if (mobile) {
      await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 });
      await cdp.send('Network.emulateNetworkConditions', {
        offline: false,
        latency: 150,
        downloadThroughput: 1_600_000 / 8,
        uploadThroughput: 750_000 / 8,
      });
    }
    let bytes = 0;
    let counting = true;
    const scripts = new Set();
    cdp.on('Network.responseReceived', ({ requestId, response }) => {
      if (/\.js$/.test(response.url) && !/\/Scene-/.test(response.url))
        scripts.add(requestId);
    });
    cdp.on('Network.loadingFinished', ({ requestId, encodedDataLength }) => {
      if (counting && scripts.has(requestId)) bytes += encodedDataLength;
    });
    await page.addInitScript(() => {
      window.vitals = { lcp: 0, element: '', cls: 0 };
      new PerformanceObserver((list) => {
        for (const entry of list.getEntries()) {
          window.vitals.lcp = entry.startTime;
          window.vitals.element = `${entry.element?.tagName}.${entry.element?.className}`;
        }
      }).observe({ type: 'largest-contentful-paint', buffered: true });
      new PerformanceObserver((list) => {
        for (const entry of list.getEntries())
          if (!entry.hadRecentInput) window.vitals.cls += entry.value;
      }).observe({ type: 'layout-shift', buffered: true });
    });
    await page.goto(url);
    await page.waitForTimeout(2500);
    const { lcp, element } = await page.evaluate(() => window.vitals);
    counting = false;
    await cdp.send('Emulation.setCPUThrottlingRate', { rate: 1 });
    await page.evaluate(async () => {
      for (let y = 0; y < document.documentElement.scrollHeight; y += 700) {
        window.scrollTo(0, y);
        await new Promise((done) => setTimeout(done, 60));
      }
    });
    const cls = await page.evaluate(() => window.vitals.cls);
    runs.push({ lcp, element, cls, js: bytes / 1024 });
    await context.close();
  }
  const result = {
    lcp: Math.round(median(runs.map((run) => run.lcp))),
    cls: Number(Math.max(...runs.map((run) => run.cls)).toFixed(4)),
    js: Math.round(median(runs.map((run) => run.js))),
  };
  const over = Object.keys(LIMITS).filter((key) => result[key] > LIMITS[key]);
  failed ||= over.length > 0;
  console.log(
    mobile ? 'mobile' : 'desktop',
    JSON.stringify({ ...result, element: runs[0].element, over }),
  );
}
await browser.close();
if (failed) process.exitCode = 1;
