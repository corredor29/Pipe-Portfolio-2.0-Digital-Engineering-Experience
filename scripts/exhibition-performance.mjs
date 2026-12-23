import { chromium } from '@playwright/test';
import { mkdir, writeFile } from 'node:fs/promises';

// Local benchmark of the actual FinalSignaturePage, not the public placeholder.
const url = process.argv[2] || 'http://127.0.0.1:4173/';
const output = process.argv[3] || 'after';
const browser = await chromium.launch();
const runs = [];
for (const mobile of [false, true]) {
  for (let run = 1; run <= 3; run++) {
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
    await page.addInitScript(() => {
      window.__labVitals = { lcp: 0, cls: 0, longTasks: [] };
      new PerformanceObserver((list) => {
        for (const e of list.getEntries()) {
          window.__labVitals.lcp = e.startTime;
          window.__labVitals.lcpElement = {
            tag: e.element?.tagName,
            className: e.element?.className,
            url: e.url,
            renderTime: e.renderTime,
            loadTime: e.loadTime,
          };
        }
      }).observe({ type: 'largest-contentful-paint', buffered: true });
      new PerformanceObserver((list) => {
        for (const e of list.getEntries())
          if (!e.hadRecentInput) window.__labVitals.cls += e.value;
      }).observe({ type: 'layout-shift', buffered: true });
      new PerformanceObserver((list) => {
        for (const e of list.getEntries())
          window.__labVitals.longTasks.push(e.duration);
      }).observe({ type: 'longtask', buffered: true });
    });
    await page.goto(url);
    await page.locator('.fs-hero[data-ready=true]').waitFor();
    await page.evaluate(async () => {
      await document.fonts.ready;
      await document.querySelector('.fs-portrait img').decode();
    });
    await page.waitForTimeout(2500);
    const result = await page.evaluate(() => ({
      ...window.__labVitals,
      fcp: performance.getEntriesByName('first-contentful-paint')[0]?.startTime,
      ttfb: performance.getEntriesByType('navigation')[0].responseStart,
      resources: performance.getEntriesByType('resource').map((r) => ({
        name: new URL(r.name).pathname,
        bytes: r.transferSize,
        duration: r.duration,
      })),
      finalRendered: !!document.querySelector('.fs-lab'),
      loadedFont: document.fonts.check('600 20px "Pipe Grotesk"'),
    }));
    runs.push({
      profile: mobile ? 'mobile-4x-1.6Mbps-150ms' : 'desktop-unthrottled',
      run,
      ...result,
    });
    console.log(
      JSON.stringify({
        profile: runs.at(-1).profile,
        run,
        lcp: result.lcp,
        cls: result.cls,
        fcp: result.fcp,
      }),
    );
    if (await page.locator('.work-loader').count()) {
      await page.locator('.work-loader').scrollIntoViewIfNeeded();
      await page.locator('#work-kodetto').waitFor();
    }
    const exhibits = page.locator(
      '.project-exhibition, .fs-flagship, .fs-second',
    );
    for (let i = 0; i < (await exhibits.count()); i++) {
      await exhibits.nth(i).scrollIntoViewIfNeeded();
      await page.waitForTimeout(160);
    }
    await page.evaluate(async () => {
      await Promise.all(
        [...document.images].map((i) => {
          i.loading = 'eager';
          return i.decode().catch(() => {});
        }),
      );
    });
    const total = await page.evaluate(() => ({
      resources: performance.getEntriesByType('resource').map((r) => ({
        name: new URL(r.name).pathname,
        bytes: r.transferSize,
      })),
      cls: window.__labVitals.cls,
    }));
    runs.at(-1).totalResources = total.resources;
    runs.at(-1).clsAfterExploration = total.cls;
    await context.close();
  }
}
await browser.close();
await mkdir('docs/phase-3.2', { recursive: true });
await writeFile(
  `docs/phase-3.2/performance-${output}.json`,
  JSON.stringify(
    {
      url,
      measuredAt: new Date().toISOString(),
      browser: 'Chromium / Playwright',
      limitation:
        'Local synthetic laboratory, not Lighthouse or field data. CLS is cumulative over the observed window; no INP claim.',
      runs,
    },
    null,
    2,
  ) + '\n',
);
