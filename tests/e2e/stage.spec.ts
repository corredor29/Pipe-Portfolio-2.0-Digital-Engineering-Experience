import { expect, test, type Page } from '@playwright/test';

const LAYERS = [
  'Lo que ve el cliente',
  'Lo que pasa al hacer clic',
  'Lo que decide el negocio',
  'Lo que queda guardado',
];
const layer = (page: Page, name: string) =>
  page.getByRole('heading', { name, exact: true });

test.describe('without motion', () => {
  test.use({ contextOptions: { reducedMotion: 'reduce' } });
  test('shows the four layers and never downloads the 3D scene', async ({
    page,
  }) => {
    const scenes: string[] = [];
    page.on('request', (request) => {
      if (/Scene-.*\.js/.test(request.url())) scenes.push(request.url());
    });
    await page.goto('/', { waitUntil: 'networkidle' });
    for (const name of LAYERS) {
      await layer(page, name).scrollIntoViewIfNeeded();
      await expect(layer(page, name)).toBeVisible();
    }
    await expect(page.locator('.painted canvas')).toHaveCount(4);
    expect(scenes).toEqual([]);
  });
});

test.describe('with motion', () => {
  test.use({ contextOptions: { reducedMotion: 'no-preference' } });

  test('keeps the text when the 3D scene cannot load', async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', (error) => errors.push(error.message));
    await page.route(/Scene-.*\.js/, (route) => route.abort());
    await page.goto('/');
    await expect(page.locator('html')).toHaveAttribute('data-still', 'true');
    await page.evaluate(() => window.scrollTo(0, window.innerHeight * 3));
    await expect(layer(page, LAYERS[0]!)).toBeVisible();
    expect(errors).toEqual([]);
  });

  test('falls back to 2D layers when the graphics context is lost', async ({
    page,
  }) => {
    await page.goto('/');
    // Sin tarjeta gráfica, compilar la escena tarda varios segundos.
    await expect(page.locator('.stage')).toHaveAttribute('data-ready', 'true', {
      timeout: 20_000,
    });
    await page
      .locator('.canvas canvas')
      .evaluate((canvas) =>
        canvas.dispatchEvent(new Event('webglcontextlost')),
      );
    await expect(page.locator('html')).toHaveAttribute('data-still', 'true');
    await expect(layer(page, LAYERS[0]!)).toBeVisible();
  });

  test('takes "Ver mi trabajo" to Kodetto', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('link', { name: 'Ver mi trabajo' }).click();
    await expect(
      page.locator('.copy[data-on="true"]').getByRole('heading'),
    ).toHaveText('Kodetto.Ai');
  });
});
