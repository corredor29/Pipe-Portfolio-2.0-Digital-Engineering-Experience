import { chromium } from '@playwright/test';
import { mkdir, writeFile } from 'node:fs/promises';
const cycle = process.argv[2] || 'cycle-2';
const dir = `docs/phase-3.2/screenshots/${cycle}`;
await mkdir(dir, { recursive: true });
const browser = await chromium.launch();
const issues = [];
for (const width of [320, 390, 768, 1440, 1920]) {
  const page = await browser.newPage({
    viewport: {
      width,
      height: width === 390 ? 844 : width === 768 ? 1024 : 900,
    },
    reducedMotion: 'reduce',
  });
  await page.goto('http://127.0.0.1:4173/');
  await page.locator('.work-loader').scrollIntoViewIfNeeded();
  await page.locator('#work-kodetto').waitFor();
  await page.evaluate(async () => {
    await document.fonts.ready;
    await Promise.all(
      [...document.images].map((i) => {
        i.loading = 'eager';
        return i.decode();
      }),
    );
  });
  for (const id of ['kodetto', 'autotaller', 'nexus', 'smart', 'flights']) {
    const el = page.locator('#work-' + id);
    await el.evaluate((e) =>
      e.scrollIntoView({ block: 'start', behavior: 'instant' }),
    );
    await el.screenshot({
      path: `${dir}/${width}-${id}.png`,
      style: '.pipe-navbar{visibility:hidden}',
    });
  }
  issues.push({
    width,
    overflow: await page.evaluate(() => ({
      scroll: document.documentElement.scrollWidth,
      width: innerWidth,
      offenders: [...document.querySelectorAll('body *')]
        .filter((e) => e.getBoundingClientRect().right > innerWidth + 1)
        .slice(0, 12)
        .map((e) => e.className),
    })),
  });
  await page.goto('http://127.0.0.1:4173/proyectos');
  await page.locator('.project-directory').waitFor();
  await page.evaluate(async () => {
    await document.fonts.ready;
    await Promise.all(
      [...document.images].map((i) => {
        i.loading = 'eager';
        return i.decode();
      }),
    );
  });
  await page.screenshot({
    path: `${dir}/${width}-directory.png`,
    fullPage: true,
  });
  await page.close();
}
await writeFile(
  `docs/phase-3.2/${cycle}.json`,
  JSON.stringify(issues, null, 2),
);
await browser.close();
console.log(issues);
