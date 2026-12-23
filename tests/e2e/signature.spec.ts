import { test, expect, type Page } from '@playwright/test';
import { mkdir } from 'node:fs/promises';
const sizes: readonly (readonly [number, number])[] = [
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
];
async function ready(page: Page) {
  await page.locator('.work-loader').waitFor();
  await page
    .locator('.work-loader')
    .evaluate((e) => e.scrollIntoView({ block: 'start', behavior: 'instant' }));
  await page.locator('#work-kodetto').waitFor();
  await page.evaluate(() => scrollTo({ top: 0, behavior: 'instant' }));
  await page.locator('.production-home').waitFor();
  await page.evaluate(async () => {
    await document.fonts.ready;
    await Promise.all(
      [...document.images].map((i) => {
        i.loading = 'eager';
        return i.decode();
      }),
    );
    await Promise.all(document.getAnimations().map((a) => a.finished));
  });
}
for (const [width, height] of sizes)
  test(`Production Signature / ${width}x${height} ES and EN`, async ({
    page,
  }) => {
    const errors: string[] = [];
    page.on('pageerror', (e) => errors.push(e.message));
    page.on('console', (m) => {
      if (m.type() === 'error') errors.push(m.text());
    });
    page.on('response', (r) => {
      if (r.status() >= 400) errors.push(`${r.status()} ${r.url()}`);
    });
    await page.setViewportSize({ width, height });
    await page.goto('/');
    for (const language of ['es', 'en']) {
      if (language === 'en') {
        await page.evaluate(() =>
          localStorage.setItem('portfolio-language', 'en'),
        );
        await page.reload();
      }
      await ready(page);
      await expect(page.locator('html')).toHaveAttribute('lang', language);
      await expect(page.getByRole('heading', { level: 1 })).toHaveCount(1);
      await expect(
        page.getByRole('heading', { level: 1 }),
      ).toHaveAccessibleName(/Felipe Corredor.*Beyond Code/);
      await expect(page.locator('.fs-name')).toContainText(
        'Full Stack Developer',
      );
      expect(
        await page
          .locator('.fs-primary')
          .evaluate((e) => getComputedStyle(e).opacity),
      ).toBe('1');
      const actions = await page.locator('.fs-actions').boundingBox();
      expect(actions).not.toBeNull();
      expect(actions!.y + actions!.height).toBeLessThanOrEqual(height);
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
      ).toBe(true);
      const path = `docs/phase-3.2/screenshots/regression/${width}x${height}-${language}`;
      await mkdir('docs/phase-3.2/screenshots/regression', { recursive: true });
      await page.screenshot({ path: `${path}-viewport.png` });
      if (language === 'es' && [390, 768, 1440, 1920].includes(width)) {
        await page
          .locator('.pipe-navbar')
          .screenshot({ path: `${path}-navbar.png` });
        for (const [selector, name] of [
          ['.fs-bridge', 'transition'],
          ['#work-kodetto', 'kodetto'],
          ['#work-autotaller', 'autotaller'],
        ] as const) {
          await page
            .locator(selector)
            .evaluate((e) =>
              e.scrollIntoView({ block: 'start', behavior: 'instant' }),
            );
          expect(
            await page.evaluate(
              () => document.documentElement.scrollWidth <= innerWidth,
            ),
          ).toBe(true);
          await page
            .locator(selector)
            .screenshot({ path: `${path}-${name}.png` });
        }
      }
      await page.evaluate(() => scrollTo({ top: 0, behavior: 'instant' }));
    }
    expect(errors).toEqual([]);
  });

test('Production Signature / desktop destinations, context color and case studies', async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/');
  await ready(page);
  await expect(page.locator('.pipe-desktop-nav a')).toHaveCount(5);
  await page.locator('.fs-primary').click();
  await expect(page).toHaveURL('/#selected-work');
  await expect(page.locator('#selected-work')).toBeFocused();
  await page
    .locator('#work-kodetto')
    .evaluate((e) => e.scrollIntoView({ block: 'start', behavior: 'instant' }));
  await expect(page.locator('.pipe-navbar')).toHaveAttribute(
    'data-surface',
    'ink',
  );
  await page.locator('#work-kodetto .work-case').click();
  await expect(page).toHaveURL('/proyectos/kodetto-ai');
  await expect(
    page.getByRole('heading', { level: 1, name: 'Kodetto.Ai' }),
  ).toBeFocused();
  await page.goto('/');
  await ready(page);
  await page.locator('#work-autotaller .work-case').click();
  await expect(page).toHaveURL('/proyectos/autotaller-manager');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(
    'AutoTallerManager',
  );
  await page
    .locator('.pipe-desktop-nav a[href="/sobre-mi#experience"]')
    .click();
  await expect(page).toHaveURL('/sobre-mi#experience');
  await expect(page.locator('#experience')).toBeFocused();
  await expect(
    page.locator('.pipe-desktop-nav a[href="/sobre-mi#experience"]'),
  ).toHaveAttribute('aria-current', 'page');
  await page.locator('.pipe-desktop-nav a[href="/contacto"]').click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Contacto');
});

for (const viewport of [
  { width: 390, height: 844 },
  { width: 844, height: 390 },
])
  test(`Production Signature / modal keyboard and scroll restoration ${viewport.width}`, async ({
    page,
  }) => {
    await page.setViewportSize(viewport);
    await page.goto('/');
    await ready(page);
    await page.locator('#work-kodetto').scrollIntoViewIfNeeded();
    const position = await page.evaluate(() => scrollY);
    const trigger = page.getByRole('button', { name: 'Abrir menú' });
    await trigger.focus();
    await page.keyboard.press('Enter');
    const dialog = page.getByRole('dialog');
    await expect(dialog).toBeVisible();
    await expect(page.locator('html')).toHaveCSS('overflow', 'hidden');
    await expect(
      dialog.getByRole('button', { name: 'Cerrar menú' }),
    ).toBeFocused();
    const controls = dialog.locator('a[href],button:not([disabled])');
    await controls.last().focus();
    await page.keyboard.press('Tab');
    await expect(controls.first()).toBeFocused();
    await page.keyboard.press('Shift+Tab');
    await expect(controls.last()).toBeFocused();
    await page.mouse.wheel(0, 400);
    await expect(
      dialog.getByRole('button', { name: 'Cerrar menú' }),
    ).toBeVisible();
    expect(await page.evaluate(() => scrollY)).toBe(position);
    await page.evaluate(async () => {
      await Promise.all(document.getAnimations().map((a) => a.finished));
    });
    await dialog.screenshot({
      path: `docs/phase-3.2/screenshots/regression/menu-${viewport.width}-es.png`,
    });
    await page.keyboard.press('Escape');
    await expect(dialog).not.toBeVisible();
    await expect(trigger).toBeFocused();
    expect(await page.evaluate(() => scrollY)).toBe(position);
    await expect(page.locator('html')).not.toHaveCSS('overflow', 'hidden');
    await trigger.click();
    await dialog.getByRole('button', { name: 'English', exact: true }).click();
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
    await expect(
      dialog.getByRole('link', { name: 'Journey', exact: true }),
    ).toBeVisible();
    await dialog.getByRole('link', { name: 'Journey', exact: true }).click();
    await expect(dialog).not.toBeVisible();
    await expect(page).toHaveURL('/sobre-mi#experience');
    await expect(page.locator('#experience')).toBeFocused();
  });

test('Production Signature / language, metadata and real CV download', async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/');
  await ready(page);
  await page
    .getByRole('button', { name: 'English', exact: true })
    .first()
    .click();
  await expect(page).toHaveTitle(/Beyond Code.*Full Stack Developer/);
  await expect(page.locator('title')).toHaveCount(1);
  await expect(page.locator('meta[name="description"]')).toHaveAttribute(
    'content',
    /Software development/,
  );
  await expect(page.locator('.fs-primary')).toContainText(
    'Explore my projects',
  );
  const [download] = await Promise.all([
    page.waitForEvent('download'),
    page.locator('.fs-resume').click(),
  ]);
  expect(download.suggestedFilename()).toContain('Felipe');
  await page.reload();
  await ready(page);
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await expect(page.locator('#work-autotaller img')).toHaveAttribute(
    'alt',
    /original application/,
  );
});

test('Production Signature / touch and reduced motion retain essential content', async ({
  browser,
}) => {
  const context = await browser.newContext({
    viewport: { width: 390, height: 844 },
    isMobile: true,
    hasTouch: true,
    reducedMotion: 'reduce',
  });
  const page = await context.newPage();
  const requests: string[] = [];
  page.on('request', (r) => requests.push(r.url()));
  await page.goto('/');
  await ready(page);
  await expect(page.locator('.fs-bridge')).not.toHaveClass(/is-animated/);
  await expect(page.locator('.fs-motion-control')).toBeDisabled();
  expect(requests.some((r) => r.includes('LocalScrollMotion'))).toBe(false);
  expect(requests.some((r) => /kodetto-desktop.*\.webp/.test(r))).toBe(false);
  await expect(page.locator('.fs-primary')).toBeVisible();
  await expect(page.locator('.fs-resume')).toBeVisible();
  await expect(page.locator('.fs-resume .bc-arrow--up')).toHaveCSS(
    'transform',
    'matrix(-1, 0, 0, -1, 0, 0)',
  );
  await expect(page.locator('.fs-line>span').first()).toHaveCSS(
    'animation-name',
    'none',
  );
  await page.locator('.fs-primary').tap();
  await expect(page).toHaveURL('/#selected-work');
  await page.locator('.work-view-switch button').first().tap();
  await expect(page.locator('.work-product-stage')).not.toHaveClass(
    /is-mobile-view/,
  );
  await page.screenshot({
    path: 'docs/phase-3.2/screenshots/regression/touch-reduced.png',
  });
  await context.close();
});

test('Production Signature / text enlargement and Chromium page zoom', async ({
  page,
}) => {
  await page.setViewportSize({ width: 1280, height: 720 });
  await page.goto('/');
  await ready(page);
  await page.evaluate(() => {
    document.documentElement.style.fontSize = '200%';
  });
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  ).toBe(true);
  await page.locator('.pipe-desktop-nav a[href="/contacto"]').focus();
  await expect(
    page.locator('.pipe-desktop-nav a[href="/contacto"]'),
  ).toBeFocused();
  await page.evaluate(() =>
    document.documentElement.style.removeProperty('font-size'),
  );
  const cdp = await page.context().newCDPSession(page);
  await cdp.send('Emulation.setPageScaleFactor', { pageScaleFactor: 2 });
  expect(await page.evaluate(() => window.visualViewport?.scale)).toBe(2);
  await expect(page.locator('.fs-primary')).toBeAttached();
  await page.screenshot({
    path: 'docs/phase-3.2/screenshots/regression/page-zoom-200.png',
  });
  await cdp.send('Emulation.setPageScaleFactor', { pageScaleFactor: 1 });
});
