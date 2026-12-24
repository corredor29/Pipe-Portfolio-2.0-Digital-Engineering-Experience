import { expect, test } from '@playwright/test';
const loader = '#loader';
test('fills the logo while loading and then leaves the page free', async ({
  page,
}) => {
  await page.goto('/', { waitUntil: 'commit' });
  await expect(page.locator(loader)).toBeVisible();
  await expect(page.locator(loader)).toHaveCount(0, { timeout: 10_000 });
  await expect(page.locator('.stage')).toBeVisible();
});
test('covers every page, not only the cover', async ({ page }) => {
  await page.goto('/contacto', { waitUntil: 'commit' });
  await expect(page.locator(loader)).toBeVisible();
  await expect(page.locator(loader)).toHaveCount(0, { timeout: 10_000 });
});
test('does not appear with reduced motion', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/', { waitUntil: 'commit' });
  await expect(page.locator('#root')).toBeAttached();
  await expect(page.locator(loader)).toHaveCount(0);
});
test('does not appear when the visitor turned motion off', async ({ page }) => {
  await page.addInitScript(() =>
    localStorage.setItem('portfolio-motion', 'off'),
  );
  await page.goto('/', { waitUntil: 'commit' });
  await expect(page.locator('#root')).toBeAttached();
  await expect(page.locator(loader)).toHaveCount(0);
});
test('never traps the visitor when the site fails to load', async ({
  page,
}) => {
  await page.route(/\/assets\/index-.*\.js$/, (route) => route.abort());
  await page.goto('/', { waitUntil: 'commit' });
  await expect(page.locator(loader)).toBeVisible();
  await expect(page.locator(loader)).toHaveCount(0, { timeout: 9_000 });
});
