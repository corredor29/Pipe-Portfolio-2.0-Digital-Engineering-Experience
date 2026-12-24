import { expect, test, type Page } from '@playwright/test';

/** Dos portátiles: dos ventas y un rechazo, decididos por el C#. */
async function buyAll(page: Page) {
  const result = page.locator('.shop-result');
  const buy = page.locator('.shop-buy');
  for (const text of ['Queda 1', 'Era el último', 'No quedan']) {
    await expect(buy).toHaveAttribute('aria-disabled', 'false');
    await buy.click();
    await expect(result).toContainText(text, { timeout: 15_000 });
  }
  await page.getByRole('button', { name: 'Ver el C#' }).click();
  await page.getByRole('button', { name: 'Ejecutar las pruebas' }).click();
  await expect(page.locator('.shop-code li')).toHaveText([
    /^Pasa/,
    /^Pasa/,
    /^Pasa/,
    /^Pasa/,
  ]);
}
test('rides from Kodetto to the shop and only then loads .NET', async ({
  page,
}) => {
  const net: string[] = [];
  page.on('request', (r) => {
    if (r.url().includes('/_framework/')) net.push(r.url());
  });
  await page.goto('/');
  const ride = page.locator('.ride-smart');
  await ride.waitFor({ state: 'attached' });
  await expect(page.locator('.shop')).toBeHidden();
  await expect(async () => {
    await ride.evaluate((el) =>
      window.scrollTo({
        top:
          window.scrollY +
          el.getBoundingClientRect().top +
          window.innerHeight * 3.3,
        behavior: 'instant',
      }),
    );
    await expect(page.locator('.shop')).toBeVisible({ timeout: 1000 });
  }).toPass();
  expect(net).toEqual([]);
  await buyAll(page);
});
test.describe('without motion', () => {
  test.use({ contextOptions: { reducedMotion: 'reduce' } });
  test('keeps the shop and drops the pipes', async ({ page }) => {
    await page.goto('/');
    await page.locator('.shop').scrollIntoViewIfNeeded();
    await expect(page.locator('.ride')).toHaveCount(1);
    await expect(page.locator('.ride canvas')).toHaveCount(0);
    await buyAll(page);
  });
});

test('plays a point of ping pong with reduced motion', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await page.getByRole('button', { name: 'Jugar un punto' }).click();
  await expect(page.getByText(/Punto para (ti|el erizo)\./)).toBeVisible();
});

test('books an appointment with the NexusOdonto rule', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  const slot = (name: string) =>
    page.getByRole('button', { name, exact: true });
  const result = page.locator('.agenda-said');
  await slot('9:00').click();
  await expect(result).toContainText('Odontólogo 2', { timeout: 30_000 });
  await slot('12:30').click();
  await expect(result).toContainText('almuerzo');
  await slot('15:00').click();
  await expect(result).toContainText('No hay odontólogos disponibles');
});

test('ends the pipe right before the contact form', async ({ page }) => {
  await page.goto('/');
  const end = page.locator('.ride-contact');
  await expect(end).toBeAttached();
  expect(
    await end.evaluate((el) =>
      el.nextElementSibling?.classList.contains('contact-section'),
    ),
  ).toBe(true);
});
