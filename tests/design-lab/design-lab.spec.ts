import { test, expect } from '@playwright/test';
import { mkdir } from 'node:fs/promises';
const concepts = ['a', 'b', 'c'] as const;
const viewports = [
  { width: 390, height: 844 },
  { width: 768, height: 1024 },
  { width: 1440, height: 900 },
  { width: 1920, height: 1080 },
];
for (const concept of concepts) {
  for (const viewport of viewports) {
    test(`${concept.toUpperCase()} / ${viewport.width}×${viewport.height} screenshot and layout`, async ({
      page,
    }) => {
      const errors: string[] = [];
      page.on('pageerror', (error) => errors.push(error.message));
      await page.setViewportSize(viewport);
      await page.goto(`/design-lab?concept=${concept}`);
      await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
      await page.evaluate(async () => {
        await document.fonts.ready;
        await Promise.all(
          Array.from(document.images, (image) => {
            image.loading = 'eager';
            return image.decode();
          }),
        );
      });
      await expect(page.locator('.lab-toolbar')).toBeVisible();
      await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
        'content',
        'noindex, nofollow',
      );
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
      ).toBe(true);
      expect(errors).toEqual([]);
      await mkdir('docs/design-lab/screenshots', { recursive: true });
      const prefix = `docs/design-lab/screenshots/${concept}-${viewport.width}x${viewport.height}`;
      await page.screenshot({ path: `${prefix}.png`, animations: 'disabled' });
      await page.screenshot({
        path: `${prefix}-full.png`,
        fullPage: true,
        animations: 'disabled',
      });
    });
  }
  test(`${concept.toUpperCase()} / reflows from 320px without concealed overflow`, async ({
    page,
  }) => {
    for (const width of [320, 375, 430, 600, 820, 1024, 1280, 2560]) {
      await page.setViewportSize({ width, height: 900 });
      await page.goto(`/design-lab?concept=${concept}`);
      await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
      ).toBe(true);
    }
  });
  test(`${concept.toUpperCase()} / keyboard skip and concept navigation`, async ({
    page,
  }) => {
    await page.goto(`/design-lab?concept=${concept}`);
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    await page.keyboard.press('Tab');
    await expect(
      page.getByRole('link', { name: 'Saltar a la propuesta' }),
    ).toBeFocused();
    await page.keyboard.press('Enter');
    await expect(page.locator('#lab-main')).toBeFocused();
    const next = concept === 'a' ? 'b' : concept === 'b' ? 'c' : 'a';
    const link = page.locator(`.lab-toolbar a[href$="?concept=${next}"]`);
    await link.focus();
    await page.keyboard.press('Enter');
    await expect(page.locator('.design-lab')).toHaveAttribute(
      'data-concept',
      next,
    );
    await expect(link).toHaveAttribute('aria-current', 'page');
  });
  test(`${concept.toUpperCase()} / reduced motion remains interactive`, async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto(`/design-lab?concept=${concept}`);
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    const control =
      concept === 'a'
        ? page.getByRole('button', { name: 'Retrato en color' })
        : concept === 'b'
          ? page.getByRole('button', { name: 'IA', exact: true })
          : page.getByRole('button', { name: 'NexusOdonto', exact: true });
    await control.focus();
    await page.keyboard.press('Space');
    await expect(control).toHaveAttribute('aria-pressed', 'true');
    expect(
      await page.locator('.design-lab').evaluate((element) =>
        Array.from(element.querySelectorAll('*')).every((node) =>
          getComputedStyle(node)
            .transitionDuration.split(',')
            .every((duration) => parseFloat(duration) === 0),
        ),
      ),
    ).toBe(true);
  });
  test(`${concept.toUpperCase()} / touch interaction has visible feedback`, async ({
    browser,
  }) => {
    const context = await browser.newContext({
      hasTouch: true,
      viewport: { width: 390, height: 844 },
    });
    const page = await context.newPage();
    await page.goto(`http://127.0.0.1:5174/design-lab?concept=${concept}`);
    if (concept === 'a') {
      const button = page.getByRole('button', { name: 'Retrato en color' });
      await button.tap();
      await expect(button).toHaveAttribute('aria-pressed', 'true');
      await expect(page.locator('.a-portrait')).toHaveClass(/is-color/);
    }
    if (concept === 'b') {
      const button = page.getByRole('button', { name: 'IA', exact: true });
      await button.tap();
      await expect(page.getByRole('status')).toContainText(
        'Inteligencia artificial',
      );
      await expect(button).toHaveAttribute('aria-pressed', 'true');
    }
    if (concept === 'c') {
      const button = page.getByRole('button', {
        name: 'NexusOdonto',
        exact: true,
      });
      await button.tap();
      await expect(page.getByRole('status')).toContainText('NexusOdonto');
      await expect(
        page.getByRole('link', { name: 'Explorar NexusOdonto' }),
      ).toHaveAttribute('href', '/proyectos/nexusodonto');
    }
    await context.close();
  });
}
