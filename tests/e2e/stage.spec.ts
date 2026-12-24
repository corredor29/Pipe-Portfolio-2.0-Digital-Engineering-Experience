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
    await page.evaluate(() => window.scrollTo(0, window.innerHeight * 1.9));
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

  test('fits the whole demo on a short phone', async ({ page }) => {
    await page.setViewportSize({ width: 360, height: 640 });
    await page.goto('/');
    await expect(page.locator('.stage')).toBeVisible();
    await page.evaluate(() => window.scrollTo(0, window.innerHeight * 1.8));
    await page.getByRole('button', { name: 'Aceptar cotización' }).click();
    await expect(page.locator('.demo .end')).toBeInViewport({
      ratio: 1,
      timeout: 15_000,
    });
  });

  test('jumps over the tour to the other projects', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('.stage')).toBeVisible();
    const skip = page.getByRole('link', { name: 'Ir a los demás proyectos' });
    await expect(skip).toBeHidden();
    await page.evaluate(() => window.scrollTo(0, window.innerHeight * 1));
    await skip.click();
    await expect(page.locator('.ride-smart')).toBeInViewport();
    await expect(page.locator('.stage')).not.toBeInViewport();
  });
});

test('shows the portrait before the code arrives, only on the cover', async ({
  page,
}) => {
  await page.route(/assets\/index-.*\.js/, () => {});
  await page.goto('/', { waitUntil: 'commit' });
  const early = page.locator('#early-portrait img');
  await expect(early).toBeVisible();
  await expect
    .poll(() => early.evaluate((el: HTMLImageElement) => el.naturalWidth))
    .toBeGreaterThan(0);
  await page.goto('/contacto', { waitUntil: 'commit' });
  await expect(page.locator('#root')).toBeAttached();
  await expect(early).toHaveCount(0);
});
test('replaces the early portrait in the same place', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  for (const width of [390, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    let release = () => {};
    const held = new Promise<void>((done) => (release = done));
    await page.route(/assets\/index-.*\.js/, async (route) => {
      await held;
      await route.continue();
    });
    await page.goto('/', { waitUntil: 'commit' });
    const early = page.locator('#early-portrait img');
    await expect
      .poll(() => early.evaluate((el: HTMLImageElement) => el.naturalWidth))
      .toBeGreaterThan(0);
    const before = (await early.boundingBox())!;
    release();
    const portrait = page.locator('.portrait');
    await expect(portrait).toBeVisible();
    await expect(early).toHaveCount(0);
    const after = (await portrait.boundingBox())!;
    expect(Math.abs(before.x - after.x)).toBeLessThan(width * 0.06);
    expect(Math.abs(before.height - after.height)).toBeLessThan(2);
    await page.unrouteAll({ behavior: 'ignoreErrors' });
  }
});

test.describe('on a phone', () => {
  test.use({
    viewport: { width: 390, height: 844 },
    isMobile: true,
    hasTouch: true,
    contextOptions: { reducedMotion: 'reduce' },
  });
  test('centres the portrait beside CODE', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('.portrait')).toBeVisible();
    await expect(page.locator('#early-portrait')).toHaveCount(0);
    await page.evaluate(() => document.fonts.ready);
    await expect
      .poll(() =>
        page.evaluate(() => {
          const code = document.querySelectorAll('.word')[1]!;
          const gap = parseFloat(
            document.documentElement.style.getPropertyValue('--gap'),
          );
          const { right } = code.getBoundingClientRect();
          return Math.abs(gap - (right + 390) / 2);
        }),
      )
      .toBeLessThan(6);
  });
  test('shows work, resume and contact on the cover', async ({ page }) => {
    await page.goto('/');
    for (const href of ['#kodetto', '.pdf', '#contacto'])
      await expect(
        page.locator(`.hero-foot a[href$="${href}"]`),
      ).toBeInViewport({ ratio: 1 });
  });
});

test('walks through Kodetto in about six screens', async ({ page }) => {
  await page.goto('/');
  const screens = await page
    .locator('.track')
    .evaluate((el) => el.getBoundingClientRect().height / innerHeight);
  expect(screens).toBeLessThanOrEqual(6);
});
