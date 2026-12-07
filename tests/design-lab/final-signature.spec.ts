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
];
async function ready(page: Page) {
  await expect(page.locator('.fs-hero')).toHaveAttribute('data-ready', 'true');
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
  test(`Final / responsive ${width}x${height}`, async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', (e) => errors.push(e.message));
    page.on('console', (m) => {
      if (m.type() === 'error') errors.push(m.text());
    });
    await page.setViewportSize({ width, height });
    await page.goto('/design-lab?concept=final');
    await ready(page);
    await expect(
      page.getByRole('heading', { level: 1, name: 'Beyond Code' }),
    ).toBeVisible();
    const actions = await page.locator('.fs-actions').boundingBox();
    expect(actions).not.toBeNull();
    expect(actions!.y + actions!.height).toBeLessThanOrEqual(height);
    await expect(page.locator('.fs-name')).toContainText('Felipe Corredor');
    await expect(page.locator('.fs-intro')).toContainText(
      'inteligencia artificial',
    );
    for (const target of [
      '.fs-hero',
      '.fs-bridge',
      '.fs-flagship',
      '.fs-second',
      '.fs-project-index',
      '.fs-contact',
    ]) {
      await page.locator(target).scrollIntoViewIfNeeded();
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
      ).toBe(true);
    }
    await page.evaluate(() => scrollTo({ top: 0, behavior: 'instant' }));
    await expect(page.locator('.bc-nav')).toHaveAttribute(
      'data-active',
      'bc-hero',
    );
    await expect(page.locator('.bc-nav')).toHaveCSS(
      'background-color',
      'rgb(188, 223, 254)',
    );
    const base = `docs/beyond-code-2.3/screenshots/final/${width}x${height}`;
    await mkdir('docs/beyond-code-2.3/screenshots/final', { recursive: true });
    await page.screenshot({ path: `${base}-viewport.png` });
    if ([390, 768, 1440, 1920].includes(width)) {
      for (const [selector, name] of [
        ['.fs-bridge', 'transition'],
        ['.fs-flagship', 'kodetto'],
        ['.fs-second', 'autotaller'],
      ] as const) {
        await page
          .locator(selector)
          .evaluate((e) =>
            e.scrollIntoView({ block: 'start', behavior: 'instant' }),
          );
        await expect(page.locator('.bc-nav')).toHaveAttribute(
          'data-active',
          'bc-work',
        );
        await page
          .locator(selector)
          .screenshot({ path: `${base}-${name}.png` });
      }
    }
    expect(errors).toEqual([]);
  });
test('Final / mobile menu, keyboard, language, Escape and CV', async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/design-lab?concept=final');
  await ready(page);
  await page.keyboard.press('Tab');
  await expect(page.locator('.bc-skip')).toBeFocused();
  const trigger = page.locator('.bc-menu-trigger');
  await trigger.click();
  const menu = page.getByRole('dialog');
  await expect(menu).toBeVisible();
  await expect(menu.locator('nav a')).toHaveCount(5);
  await menu.getByRole('button', { name: 'English', exact: true }).click();
  await expect(menu.getByRole('link', { name: 'Journey' })).toBeVisible();
  const focusable = menu.locator('a[href],button:not([disabled])');
  await focusable.last().focus();
  await page.keyboard.press('Tab');
  await expect(focusable.first()).toBeFocused();
  await page.keyboard.press('Shift+Tab');
  await expect(focusable.last()).toBeFocused();
  await menu.screenshot({
    path: 'docs/beyond-code-2.3/screenshots/final/mobile-menu-en.png',
  });
  await page.keyboard.press('Escape');
  await expect(menu).not.toBeVisible();
  await expect(trigger).toBeFocused();
  await expect(page.locator('.fs-primary')).toContainText(
    'Explore my projects',
  );
  await page.reload();
  await ready(page);
  await expect(page.locator('.fs-lab')).toHaveAttribute('lang', 'en');
  const download = await Promise.all([
    page.waitForEvent('download'),
    page.locator('.fs-resume').click(),
  ]);
  expect(download[0].suggestedFilename()).toContain('Felipe');
});
test('Final / desktop navigation, bilingual copy and comparisons', async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/design-lab?concept=final');
  await ready(page);
  await expect(page.locator('.bc-desktop-nav a')).toHaveCount(5);
  await page
    .getByRole('button', { name: 'English', exact: true })
    .first()
    .click();
  await expect(page.locator('.fs-product-description')).toContainText(
    'Full Stack Developer & CTO',
  );
  await page
    .getByRole('button', { name: 'Espa\u00f1ol', exact: true })
    .first()
    .click();
  await page.locator('.bc-desktop-nav a[href="#bc-journey"]').click();
  await expect(page.locator('.bc-nav')).toHaveAttribute(
    'data-active',
    'bc-journey',
  );
  await expect(
    page.locator('.bc-desktop-nav a[href="#bc-journey"]'),
  ).toHaveAttribute('aria-current', 'location');
  await page.evaluate(() => scrollTo({ top: 0, behavior: 'instant' }));
  await page.locator('.fs-lab-strip summary').click();
  await expect(page.locator('.fs-lab-strip details a')).toHaveCount(3);
  await page.locator('.fs-lab-strip a[href$="a2"]').click();
  await expect(page.locator('.bc-lab')).toHaveAttribute(
    'data-variant',
    'cinematic',
  );
});
test('Final / reduced motion and static transition', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/design-lab?concept=final');
  await ready(page);
  await expect(page.locator('.fs-bridge-static')).toHaveCount(1);
  await expect(page.locator('.fs-motion-control')).toBeDisabled();
  await expect(page.locator('.fs-portrait-motion')).toHaveCSS(
    'transform',
    'none',
  );
  await page.screenshot({
    path: 'docs/beyond-code-2.3/screenshots/final/reduced-motion.png',
  });
});
test('Final / touch requests mobile capture until desktop is chosen', async ({
  browser,
}) => {
  const context = await browser.newContext({
    viewport: { width: 390, height: 844 },
    hasTouch: true,
    isMobile: true,
  });
  const page = await context.newPage();
  const requests: string[] = [];
  page.on('request', (r) => {
    if (r.resourceType() === 'image') requests.push(r.url());
  });
  await page.goto('/design-lab?concept=final');
  await ready(page);
  await expect(page.locator('.fs-bridge-static')).toHaveCount(1);
  await expect(page.locator('.fs-phone-peek')).toHaveCount(0);
  expect(requests.some((u) => /kodetto-desktop-(640|1100)/.test(u))).toBe(
    false,
  );
  await page.locator('.fs-product-switch button').first().tap();
  await expect(page.locator('.fs-product-scene')).not.toHaveClass(
    /is-mobile-view/,
  );
  await expect
    .poll(() => requests.some((u) => /kodetto-desktop-(640|1100)/.test(u)))
    .toBe(true);
  await context.close();
});
test('Final / exact gallery order, actual case routes and source assets', async ({
  page,
  request,
}) => {
  await page.goto('/design-lab?concept=final');
  await ready(page);
  expect(
    await page
      .locator('.fs-project-index li a > span:nth-child(2)')
      .allTextContents(),
  ).toEqual([
    'Kodetto.Ai',
    'AutoTallerManager',
    'NexusOdonto',
    'SmartInventory',
    'Gestor de vuelos',
  ]);
  await expect(page.locator('.fs-product-description')).toContainText(
    'C# \u00b7 .NET \u00b7 PostgreSQL',
  );
  for (const href of [
    '/proyectos/kodetto-ai',
    '/proyectos/autotaller-manager',
    '/proyectos/nexusodonto',
    '/proyectos/smartinventory',
    '/proyectos/gestor-de-vuelos',
  ]) {
    await page.goto(href);
    await expect(page.getByRole('heading', { level: 1 })).not.toContainText(
      /404|No encontrad/,
    );
  }
  expect(
    (await request.get('/documents/HojaDeVida_FelipeCorreder.pdf')).status(),
  ).toBe(200);
});
