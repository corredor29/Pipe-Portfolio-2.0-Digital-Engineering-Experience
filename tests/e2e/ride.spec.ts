import { expect, test, type Page } from '@playwright/test';

/** Los tres primeros clientes piden portátil y solo hay dos: decide el C#. */
async function buyAll(page: Page) {
  const result = page.locator('.shop-result');
  const laptop = page.locator('.shop-item', { hasText: 'portátil' });
  for (const text of ['Queda 1', 'Era el último', 'No quedan']) {
    await expect(laptop).toHaveAttribute('aria-disabled', 'false');
    await laptop.click();
    await expect(result).toContainText(text, { timeout: 15_000 });
  }
  await expect(page.locator('.shop-invoices tr')).toHaveCount(2);
  await page.getByRole('button', { name: 'Ver el C#' }).click();
  await page.getByRole('button', { name: 'Ejecutar las pruebas' }).click();
  await expect(page.locator('.shop-code li')).toHaveText([
    /^Pasa/,
    /^Pasa/,
    /^Pasa/,
    /^Pasa/,
  ]);
}
test('serves the queue and only then loads .NET', async ({ page }) => {
  const net: string[] = [];
  page.on('request', (r) => {
    if (r.url().includes('/_framework/')) net.push(r.url());
  });
  await page.goto('/');
  await page.locator('.ride-smart + .ride-game').scrollIntoViewIfNeeded();
  await page.locator('.shop').scrollIntoViewIfNeeded();
  expect(net).toEqual([]);
  await buyAll(page);
});
test.describe('without motion', () => {
  test.use({ contextOptions: { reducedMotion: 'reduce' } });
  test('keeps the games and drops the pipes', async ({ page }) => {
    await page.goto('/');
    await page.locator('.shop').scrollIntoViewIfNeeded();
    await expect(page.locator('.ride')).toHaveCount(0);
    await expect(page.locator('.patience')).toHaveCount(0);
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
  expect(await end.evaluate((el) => el.nextElementSibling?.id)).toBe(
    'contacto',
  );
  // El formulario llega cuando el visitante ya se mueve.
  await page.mouse.wheel(0, 200);
  await expect(page.locator('#contacto.contact-section')).toBeAttached();
});
