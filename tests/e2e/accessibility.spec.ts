import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

test.use({ contextOptions: { reducedMotion: 'reduce' } });

const PAGES = [
  '/',
  '/proyectos',
  '/proyectos/smartinventory',
  '/proyectos/reserva-de-salas',
  '/sobre-mi',
  '/contacto',
];
for (const language of ['es', 'en'])
  for (const path of PAGES)
    test(`${path} is accessible in ${language}`, async ({ page }) => {
      await page.addInitScript(
        (value) => localStorage.setItem('portfolio-language', value),
        language,
      );
      await page.goto(path);
      await expect(page.locator('html')).toHaveAttribute('lang', language);
      await expect(page.locator('h1')).toHaveCount(1);
      // Se pinta todo antes de medir: lo que está lejos se omite al dibujar.
      await page.addStyleTag({
        content:
          '.world{content-visibility:visible!important}*,*::before,*::after{animation:none!important;transition:none!important}',
      });
      for (const world of await page.locator('.world').all())
        await world.scrollIntoViewIfNeeded();
      await page.evaluate(() => window.scrollTo(0, 0));
      const repeated = await page.evaluate(() => {
        const ids = [...document.querySelectorAll('[id]')].map((el) => el.id);
        return ids.filter((id, i) => ids.indexOf(id) !== i);
      });
      expect(repeated).toEqual([]);
      const { violations } = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
        .analyze();
      expect(
        violations.flatMap(({ id, nodes }) =>
          nodes.map(
            (node) =>
              `${id}: ${node.target.join(' ')} ${node.any[0]?.message ?? ''}`,
          ),
        ),
      ).toEqual([]);
    });

test('shows where the keyboard is on every control', async ({ page }) => {
  test.setTimeout(60_000);
  await page.goto('/');
  await expect(page.locator('h1')).toBeVisible();
  const missing: string[] = [];
  let last = '';
  for (let i = 0; i < 140; i++) {
    await page.keyboard.press('Tab');
    const now = await page.evaluate(() => {
      const el = document.activeElement as HTMLElement;
      const { outlineStyle, outlineWidth, boxShadow } = getComputedStyle(el);
      return {
        name: `${el.tagName} ${el.className} ${el.textContent?.slice(0, 30)}`,
        shown:
          el === document.body ||
          (outlineStyle !== 'none' && outlineWidth !== '0px') ||
          boxShadow !== 'none',
      };
    });
    if (!now.shown) missing.push(now.name);
    last = now.name;
  }
  expect(last).not.toBe('');
  expect(missing).toEqual([]);
});
