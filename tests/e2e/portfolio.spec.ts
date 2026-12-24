import { test, expect } from '@playwright/test';
const widths = [320, 375, 390, 430, 768, 1024, 1280, 1440, 1920, 2560];
for (const width of widths) {
  test(`no horizontal overflow across all routes at ${width}px`, async ({
    page,
  }, testInfo) => {
    await page.setViewportSize({ width, height: 900 });
    for (const path of [
      '/',
      '/proyectos',
      '/proyectos/autotaller-manager',
      '/proyectos/hand-tracking',
      '/sobre-mi',
      '/contacto',
      '/unknown',
    ]) {
      await page.goto(path);
      await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
      await expect
        .poll(() =>
          page.evaluate(
            () => document.documentElement.scrollWidth <= window.innerWidth,
          ),
        )
        .toBe(true);
      if (path === '/proyectos') {
        const screenshot = testInfo.outputPath(`projects-${width}.png`);
        await page.screenshot({ path: screenshot, fullPage: true });
        await testInfo.attach(`projects-${width}`, {
          path: screenshot,
          contentType: 'image/png',
        });
      }
    }
  });
}
test('navigates with links and restores focus', async ({ page }) => {
  await page.goto('/');
  await page
    .getByRole('navigation')
    .getByRole('link', { name: 'Proyectos', exact: true })
    .click();
  await expect(page).toHaveURL('/proyectos');
  await expect(page).toHaveTitle('Proyectos | Felipe Corredor');
  await expect(page.getByRole('heading', { level: 1 })).toBeFocused();
  await page.getByRole('link', { name: 'Kodetto.Ai' }).click();
  await expect(page).toHaveURL('/proyectos/kodetto-ai');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(
    'Kodetto.Ai',
  );
  await page.goBack();
  await expect(page).toHaveURL('/proyectos');
});
test('supports keyboard skip link and navigation', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  await page.keyboard.press('Tab');
  await expect(
    page.getByRole('link', { name: 'Saltar al contenido' }),
  ).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page.locator('main')).toBeFocused();
  await page
    .getByRole('navigation')
    .getByRole('link', { name: 'Proyectos', exact: true })
    .focus();
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL('/proyectos');
});
test('persists language across reloads and internal navigation', async ({
  page,
}) => {
  await page.goto('/');
  await page
    .getByRole('button', { name: 'EN, English', exact: true })
    .first()
    .click();
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await page.reload();
  await expect(page.getByRole('link', { name: 'See my work' })).toBeVisible();
  await page
    .getByRole('navigation')
    .getByRole('link', { name: 'Projects', exact: true })
    .click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Projects');
});
test('respects reduced motion and keeps content in normal flow', async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/proyectos');
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  expect(
    await page.evaluate(
      () => matchMedia('(prefers-reduced-motion: reduce)').matches,
    ),
  ).toBe(true);
  await expect(page.locator('main > div')).toHaveCSS('opacity', '1');
  await expect(page.locator('main > div')).toHaveCSS('transform', 'none');
  await page.getByRole('link', { name: 'Kodetto.Ai' }).click();
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
});
test('serves direct internal routes, metadata, CV and missing project handling', async ({
  page,
  request,
}) => {
  await page.goto('/proyectos/nexusodonto');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(
    'NexusOdonto',
  );
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
    'href',
    /\/proyectos\/nexusodonto$/,
  );
  const cv = await request.get('/documents/HojaDeVida_FelipeCorredor.pdf');
  expect(cv.ok()).toBe(true);
  expect(cv.headers()['content-type']).toContain('application/pdf');
  await page.goto('/proyectos/missing');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(
    'Página no encontrada',
  );
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
    'content',
    'noindex, follow',
  );
});

test('keeps the creative lab out of production routes', async ({ page }) => {
  await page.goto('/design-lab?concept=b');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(
    'P\u00e1gina no encontrada',
  );
  await expect(page.locator('.lab-toolbar')).toHaveCount(0);
});

for (const viewport of [
  { width: 390, height: 844 },
  { width: 844, height: 390 },
])
  test(`menu keeps focus and scroll position at ${viewport.width}px`, async ({
    page,
  }) => {
    await page.setViewportSize(viewport);
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/proyectos');
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    // La letra de los títulos, al llegar, puede mover un poco la página.
    await page.evaluate(() => document.fonts.ready);
    await page.evaluate(() => window.scrollTo(0, 300));
    const trigger = page.getByRole('button', { name: 'Abrir menú' });
    await trigger.focus();
    const position = await page.evaluate(() => scrollY);
    await page.keyboard.press('Enter');
    const dialog = page.getByRole('dialog');
    await expect(
      dialog.getByRole('button', { name: 'Cerrar menú' }),
    ).toBeFocused();
    await expect(page.locator('html')).toHaveCSS('overflow', 'hidden');
    const controls = dialog.locator('a[href],button:not([disabled])');
    await controls.last().focus();
    await page.keyboard.press('Tab');
    await expect(controls.first()).toBeFocused();
    await page.keyboard.press('Shift+Tab');
    await expect(controls.last()).toBeFocused();
    await page.keyboard.press('Escape');
    await expect(dialog).not.toBeVisible();
    await expect(trigger).toBeFocused();
    expect(await page.evaluate(() => scrollY)).toBe(position);
    await trigger.click();
    await dialog
      .getByRole('button', { name: 'EN, English', exact: true })
      .click();
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
    await dialog.getByRole('link', { name: 'Contact', exact: true }).click();
    await expect(dialog).not.toBeVisible();
    await expect(page).toHaveURL('/contacto');
  });
test('downloads the CV from the cover', async ({ page }) => {
  await page.goto('/');
  const [download] = await Promise.all([
    page.waitForEvent('download'),
    page.getByRole('link', { name: 'Descargar CV' }).first().click(),
  ]);
  expect(download.suggestedFilename()).toContain('Felipe');
});
test('keeps everything inside the page with enlarged text', async ({
  page,
}) => {
  await page.setViewportSize({ width: 640, height: 900 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  for (const path of ['/', '/proyectos', '/sobre-mi', '/contacto']) {
    await page.goto(path);
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    await page.addStyleTag({ content: 'html{font-size:200%}' });
    await expect
      .poll(() =>
        page.evaluate(() => document.documentElement.scrollWidth - innerWidth),
      )
      .toBeLessThanOrEqual(0);
  }
});
test('opens a small project with the keyboard', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  const button = page.getByRole('button', { name: 'CleanShop' });
  await button.focus();
  await page.keyboard.press('Enter');
  await expect(button).toHaveAttribute('aria-expanded', 'true');
  await expect(button).toBeInViewport();
  await expect(page.locator('.mini:not([hidden])')).toHaveCount(1);
});

test('serves each project with its own link preview', async ({
  page,
  request,
}) => {
  const html = await (await request.get('/proyectos/smartinventory')).text();
  expect(html).toContain('/share/smartinventory.jpg');
  await page.goto('/proyectos/smartinventory');
  await expect(page.locator('h1')).toBeVisible();
  await expect(page.locator('meta[name="description"]')).toHaveCount(1);
  await expect(page.locator('link[rel="canonical"]')).toHaveCount(1);
});
