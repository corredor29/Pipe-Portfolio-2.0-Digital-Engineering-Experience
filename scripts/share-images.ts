// Genera public/share. Uso: npm run share:images con el sitio local abierto.
import { readFile, mkdir } from 'node:fs/promises';
import { chromium } from '@playwright/test';
import { projects } from '../src/features/projects/data/projects.data';
import { shareShot } from './share-pages';

const site = process.argv[2] || 'http://127.0.0.1:5174/';
await mkdir('public/share', { recursive: true });
const browser = await chromium.launch();
const context = await browser.newContext({
  viewport: { width: 1200, height: 630 },
  reducedMotion: 'reduce',
});
const save = { type: 'jpeg', quality: 82 } as const;
const cover = async () => {
  const page = await context.newPage();
  await page.goto(site, { waitUntil: 'networkidle' });
  await page.addStyleTag({
    content:
      '.actions, .flow-pipe, header nav, header .site-tools, header button, header a[download] { visibility: hidden !important }',
  });
  await page.waitForTimeout(3000);
  await page.screenshot({ path: 'public/share/portada.jpg', ...save });
};
const captures = async () => {
  const page = await context.newPage();
  for (const project of projects) {
    const shot = shareShot(project);
    if (!shot) continue;
    const file = await readFile(`src/assets/projects/shots/${shot.src}.webp`);
    await page.setContent(
      `<body style="margin:0"><img style="display:block;width:1200px;height:630px;object-fit:cover;object-position:top" src="data:image/webp;base64,${file.toString('base64')}">`,
    );
    await page.locator('img').evaluate((img: HTMLImageElement) => img.decode());
    await page.screenshot({
      path: `public/share/${project.slug}.jpg`,
      ...save,
    });
  }
};
await Promise.all([cover(), captures()]);
await browser.close();
