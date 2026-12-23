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
  await page.getByRole('link', { name: 'Ver proyectos' }).click();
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
  await page.getByRole('link', { name: 'Ver proyectos' }).focus();
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL('/proyectos');
});
test('persists language across reloads and internal navigation', async ({
  page,
}) => {
  await page.goto('/');
  await page
    .getByRole('button', { name: 'English', exact: true })
    .first()
    .click();
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await page.reload();
  await expect(page.getByRole('link', { name: 'View projects' })).toBeVisible();
  await page.getByRole('link', { name: 'View projects' }).click();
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
  const cv = await request.get('/documents/HojaDeVida_FelipeCorreder.pdf');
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
