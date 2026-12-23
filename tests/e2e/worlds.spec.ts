import { expect, test } from '@playwright/test';

test.use({ contextOptions: { reducedMotion: 'reduce' } });

const ORDER = [
  'kodetto',
  'jarvis',
  'smart',
  'nexus',
  'zentra',
  'auto',
  'pingpong',
  'hotel',
  'vuelos',
];

test('shows the nine projects in order with every capture loaded', async ({
  page,
}) => {
  await page.goto('/');
  const worlds = page.locator('.world');
  await expect(worlds).toHaveCount(ORDER.length);
  expect(await worlds.evaluateAll((all) => all.map((w) => w.id))).toEqual(
    ORDER,
  );
  for (const id of ORDER) {
    const world = page.locator(`#${id}`);
    await world.scrollIntoViewIfNeeded();
    for (const image of await world.locator('img').all()) {
      if ((await image.getAttribute('aria-hidden')) === 'true') continue;
      await image.scrollIntoViewIfNeeded();
      await expect
        .poll(() => image.evaluate((el: HTMLImageElement) => el.naturalWidth))
        .toBeGreaterThan(0);
    }
  }
});

test('opens a direct link at its project', async ({ page }) => {
  await page.goto('/#pingpong');
  const world = page.locator('#pingpong');
  await expect(world).toBeInViewport();
  await expect
    .poll(async () => Math.abs((await world.boundingBox())!.y))
    .toBeLessThan(120);
});

test('keeps the position when coming back from a project', async ({ page }) => {
  await page.goto('/');
  const link = page.getByRole('link', { name: 'Ver el proyecto Zentra' });
  await link.scrollIntoViewIfNeeded();
  await page.waitForTimeout(400);
  const before = (await link.boundingBox())!.y;
  await link.click();
  await expect(page).toHaveURL(/\/proyectos\/zentra$/);
  await page.goBack();
  await expect(link).toBeInViewport();
  await expect
    .poll(async () => Math.abs((await link.boundingBox())!.y - before))
    .toBeLessThan(120);
});

test('keeps the position when coming back to an address with a hash', async ({
  page,
}) => {
  await page.goto('/#contacto');
  await expect(page.locator('#contacto')).toBeInViewport();
  const link = page.getByRole('link', { name: 'Ver el proyecto Zentra' });
  await link.scrollIntoViewIfNeeded();
  await page.waitForTimeout(400);
  const before = (await link.boundingBox())!.y;
  await link.click();
  await expect(page).toHaveURL(/\/proyectos\/zentra$/);
  await page.goBack();
  await expect(link).toBeInViewport();
  await page.waitForTimeout(400);
  expect(Math.abs((await link.boundingBox())!.y - before)).toBeLessThan(120);
});

test('ignores an address with a broken hash', async ({ page }) => {
  await page.goto('/#100%');
  await expect(page.locator('.world').first()).toBeAttached();
  await page.waitForTimeout(500);
  await expect(page.locator('h1')).toHaveAccessibleName(
    'Felipe Corredor. Beyond Code',
  );
});
