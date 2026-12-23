import { test, expect, type Page } from '@playwright/test';
import { mkdir } from 'node:fs/promises';
const sizes = [
  [320, 568],
  [375, 667],
  [390, 844],
  [430, 932],
  [844, 390],
  [768, 1024],
  [1024, 768],
  [1280, 720],
  [1440, 900],
  [1920, 1080],
  [2560, 1440],
  [3440, 1440],
] as const;
const slugs = [
  'kodetto-ai',
  'autotaller-manager',
  'nexusodonto',
  'smartinventory',
  'gestor-de-vuelos',
];
async function ready(page: Page) {
  await page.locator('.work-loader').waitFor();
  await page
    .locator('.work-loader')
    .evaluate((e) => e.scrollIntoView({ block: 'start', behavior: 'instant' }));
  await page.locator('#work-kodetto').waitFor();
  await page.evaluate(() => scrollTo({ top: 0, behavior: 'instant' }));
  await page.locator('.selected-work').waitFor();
  await page.evaluate(async () => {
    await document.fonts.ready;
    await Promise.all(
      [...document.images].map((i) => {
        i.loading = 'eager';
        return i.decode();
      }),
    );
  });
}
for (const [width, height] of sizes)
  test(`Exhibition / ${width}x${height} ES and EN`, async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', (e) => errors.push(e.message));
    page.on('console', (m) => {
      if (m.type() === 'error') errors.push(m.text());
    });
    page.on('response', (r) => {
      if (r.status() >= 400) errors.push(`${r.status()} ${r.url()}`);
    });
    await page.setViewportSize({ width, height });
    for (const lang of ['es', 'en']) {
      await page.addInitScript(
        (l) => localStorage.setItem('portfolio-language', l),
        lang,
      );
      await page.goto('/');
      await ready(page);
      await expect(page.locator('html')).toHaveAttribute('lang', lang);
      await expect(page.locator('.project-exhibition')).toHaveCount(5);
      expect(
        await page
          .locator('.project-exhibition')
          .evaluateAll((es) => es.map((e) => e.getAttribute('data-project'))),
      ).toEqual(slugs);
      await expect(page.locator('.work-introduction h2')).toHaveCount(1);
      const root = `docs/phase-3.2/screenshots/final/${width}x${height}-${lang}`;
      await mkdir('docs/phase-3.2/screenshots/final', { recursive: true });
      await page.screenshot({ path: `${root}-hero.png` });
      for (const [index, slug] of slugs.entries()) {
        const article = page.locator('.project-exhibition').nth(index);
        await expect(article.getByRole('heading', { level: 3 })).toHaveCount(1);
        await expect(article.locator('.work-case')).toHaveAttribute(
          'href',
          `/proyectos/${slug}`,
        );
        await article.evaluate((e) =>
          e.scrollIntoView({ block: 'start', behavior: 'instant' }),
        );
        expect(
          await page.evaluate(
            () => document.documentElement.scrollWidth <= innerWidth,
          ),
        ).toBe(true);
        await article.screenshot({
          path: `${root}-${slug}.png`,
          style: '.pipe-navbar{visibility:hidden}',
        });
      }
      await page.goto('/proyectos');
      await page.locator('.project-directory').waitFor();
      await page.evaluate(async () => {
        await Promise.all(
          [...document.images].map((i) => {
            i.loading = 'eager';
            return i.decode();
          }),
        );
      });
      await expect(page.locator('.work-directory-list>li')).toHaveCount(5);
      await expect(page.locator('.work-archive>ol>li')).toHaveCount(6);
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
      ).toBe(true);
      await page.screenshot({ path: `${root}-directory.png`, fullPage: true });
    }
    expect(errors).toEqual([]);
  });
test('Exhibition / keyboard media modal and focus restoration', async ({
  page,
}) => {
  await page.goto('/');
  await ready(page);
  const trigger = page.locator('#work-autotaller .work-media button');
  await trigger.focus();
  await page.keyboard.press('Enter');
  const dialog = page.getByRole('dialog', {
    name: 'Visor de capturas originales',
  });
  await expect(dialog).toBeVisible();
  await expect(page.locator('html')).toHaveCSS('overflow', 'hidden');
  const close = dialog.getByRole('button');
  await expect(close).toBeFocused();
  await page.keyboard.press('Tab');
  await expect(close).toBeFocused();
  await page.keyboard.press('Shift+Tab');
  await expect(close).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(dialog).not.toBeVisible();
  await expect(trigger).toBeFocused();
  await expect(page.locator('html')).not.toHaveCSS('overflow', 'hidden');
});
test('Exhibition / all five case routes and repository provenance', async ({
  page,
}) => {
  for (const slug of slugs) {
    await page.goto('/');
    await ready(page);
    await page.locator(`a.work-case[href="/proyectos/${slug}"]`).click();
    await expect(page).toHaveURL(`/proyectos/${slug}`);
    await expect(page.getByRole('heading', { level: 1 })).toBeFocused();
  }
  await page.goto('/');
  await ready(page);
  for (const details of await page.locator('.work-repositories').all()) {
    await details.locator('summary').click();
    for (const link of await details.getByRole('link').all()) {
      await expect(link).toHaveAttribute('href', /^https:\/\/github.com\//);
      await expect(link).toHaveAttribute('rel', 'noreferrer');
    }
  }
});
test('Exhibition / archive categories preserve history and keyboard controls', async ({
  page,
}) => {
  await page.goto('/proyectos');
  const filters = page.locator('.work-archive-filters');
  const counts = [6, 2, 1, 1, 2];
  for (let i = 0; i < 5; i++) {
    const button = filters.getByRole('button').nth(i);
    await button.focus();
    await page.keyboard.press('Enter');
    await expect(button).toHaveAttribute('aria-pressed', 'true');
    await expect(page.locator('.work-archive>ol>li')).toHaveCount(counts[i]!);
  }
  await filters.getByRole('button').first().click();
  await expect(page.locator('.work-archive>ol>li')).toHaveCount(6);
  await expect(page.locator('.work-archive-side a')).toHaveCount(6);
});
test('Exhibition / touch, reduced motion and original media disclosure', async ({
  browser,
}) => {
  const context = await browser.newContext({
    viewport: { width: 390, height: 844 },
    hasTouch: true,
    isMobile: true,
    reducedMotion: 'reduce',
  });
  const page = await context.newPage();
  await page.goto('/');
  await ready(page);
  await page.locator('.work-view-switch button').first().tap();
  await expect(page.locator('.work-product-stage')).not.toHaveClass(
    /is-mobile-view/,
  );
  await page.locator('#work-smart .work-screenshot-disclosure summary').tap();
  await expect(
    page.locator('#work-smart .work-screenshot-disclosure'),
  ).toHaveAttribute('open', '');
  const trigger = page.locator('#work-nexus .work-media button');
  await trigger.tap();
  const dialog = page.getByRole('dialog');
  await expect(dialog).toBeVisible();
  await dialog.getByRole('button').tap();
  await expect(dialog).not.toBeVisible();
  await expect(page.locator('.work-case svg').first()).toHaveCSS(
    'transition-duration',
    '0s',
  );
  await context.close();
});
test('Exhibition / initial load defers lower projects and no fabricated flight UI', async ({
  page,
}) => {
  const assets: string[] = [];
  page.on('request', (r) => assets.push(r.url()));
  await page.goto('/');
  await page.locator('.work-loader').waitFor();
  await page.waitForTimeout(250);
  expect(assets.some((a) => /nexus-1500|laptop-900|smart-1400/.test(a))).toBe(
    false,
  );
  expect(assets.some((a) => /Exhibition-/.test(a))).toBe(false);
  await ready(page);
  await expect(page.locator('#work-flights img')).toHaveCount(0);
  await expect(page.locator('#work-flights code')).toContainText(
    'IFlightsOperationalService',
  );
  await expect(page.locator('#work-kodetto .work-metadata')).toContainText(
    'CTO',
  );
  await expect(page.locator('#work-autotaller .work-metadata')).toContainText(
    'JavaScript',
  );
  await expect(page.locator('#work-nexus .work-metadata')).toContainText(
    'Oracle',
  );
});
