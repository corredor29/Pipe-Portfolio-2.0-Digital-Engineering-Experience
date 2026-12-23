import { test, expect, type Page } from '@playwright/test';
import { mkdir } from 'node:fs/promises';
const concepts = ['a1', 'a2', 'a3'] as const;
const viewports = [
  { width: 390, height: 844 },
  { width: 768, height: 1024 },
  { width: 1440, height: 900 },
  { width: 1920, height: 1080 },
];
async function ready(page: Page) {
  await expect(page.locator('.bc-hero')).toHaveAttribute('data-ready', 'true');
  await page.evaluate(async () => {
    await document.fonts.ready;
    await Promise.all(
      Array.from(document.images, (image) => {
        image.loading = 'eager';
        return image.decode();
      }),
    );
  });
}
async function captureRegion(
  page: Page,
  selector: string,
  path: string,
  includeNav = false,
) {
  const box = await page.locator(selector).boundingBox();
  if (!box) throw new Error(`Missing ${selector}`);
  const nav = includeNav ? await page.locator('.bc-nav').boundingBox() : null;
  const y = nav ? nav.y : box.y;
  const height = box.y + box.height - y;
  await page.screenshot({
    path,
    fullPage: true,
    clip: { x: 0, y, width: page.viewportSize()?.width || 1440, height },
    animations: 'disabled',
  });
}
for (const concept of concepts) {
  for (const viewport of viewports) {
    test(`Beyond ${concept} / evidence ${viewport.width}x${viewport.height}`, async ({
      page,
    }) => {
      const errors: string[] = [];
      page.on('pageerror', (error) => errors.push(error.message));
      await page.setViewportSize(viewport);
      await page.goto(`/design-lab?concept=${concept}`);
      await ready(page);
      await expect(
        page.getByRole('heading', { level: 1, name: 'Beyond Code' }),
      ).toBeVisible();
      await page.locator('.bc-bridge').scrollIntoViewIfNeeded();
      await expect(page.locator('#bc-selected-title')).toHaveCSS(
        'opacity',
        '1',
      );
      await page.evaluate(() => scrollTo({ top: 0, behavior: 'instant' }));
      await expect(page.locator('.bc-nav')).toHaveAttribute(
        'data-active',
        'bc-hero',
      );
      await page.evaluate(
        () =>
          new Promise<void>((resolve) =>
            requestAnimationFrame(() => requestAnimationFrame(() => resolve())),
          ),
      );
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
      ).toBe(true);
      expect(errors).toEqual([]);
      const base = `docs/beyond-code-2.2/screenshots/${concept}-${viewport.width}x${viewport.height}`;
      await mkdir('docs/beyond-code-2.2/screenshots', { recursive: true });
      await page.screenshot({
        path: `${base}-viewport.png`,
        animations: 'disabled',
      });
      await page.screenshot({
        path: `${base}-full.png`,
        fullPage: true,
        animations: 'disabled',
      });
      await captureRegion(page, '.bc-hero', `${base}-hero.png`, true);
      await captureRegion(page, '.bc-nav', `${base}-navbar.png`);
      await captureRegion(page, '.bc-bridge', `${base}-transition.png`);
      await captureRegion(page, '.bc-flagship', `${base}-kodetto.png`);
      const frame = await page
        .locator('.bc-desktop-viewport')
        .evaluate((element) => ({
          w: element.clientWidth,
          h: element.clientHeight,
        }));
      expect(
        Math.abs(frame.w / frame.h - (viewport.width < 673 ? 1.5 : 1.6)),
      ).toBeLessThan(0.02);
      await expect(
        page.getByText('Desarrollador Full Stack y CTO', { exact: true }),
      ).toBeVisible();
      if (viewport.width <= 768) {
        await page
          .getByRole('button', { name: 'Abrir menú', exact: true })
          .click();
        await expect(page.getByRole('dialog')).toBeVisible();
        await page.screenshot({ path: `${base}-menu.png` });
        await page.keyboard.press('Escape');
        await expect(page.getByRole('dialog')).not.toBeVisible();
      }
    });
  }
  test(`Beyond ${concept} / responsive matrix and landscape`, async ({
    page,
  }) => {
    test.setTimeout(60_000); // Thirteen complete page loads across viewport classes.
    const sizes = [
      [320, 568],
      [375, 667],
      [390, 844],
      [430, 932],
      [768, 1024],
      [1024, 768],
      [1280, 720],
      [1440, 900],
      [1920, 1080],
      [2560, 1080],
      [844, 390],
      [1024, 600],
      [768, 500],
    ];
    await page.emulateMedia({ reducedMotion: 'reduce' });
    for (const [width = 320, height = 568] of sizes) {
      await page.setViewportSize({ width, height });
      await page.goto(`/design-lab?concept=${concept}`);
      await ready(page);
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
        `${concept} at ${width}x${height}`,
      ).toBe(true);
      const columns = await page
        .locator('.bc-nav')
        .evaluate(
          (e) => getComputedStyle(e).gridTemplateColumns.split(' ').length,
        );
      expect(columns).toBe(width <= 672 ? 4 : width <= 1088 ? 8 : 12);
    }
  });
  test(`Beyond ${concept} / mobile keyboard modal and section navigation`, async ({
    page,
  }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(`/design-lab?concept=${concept}`);
    await ready(page);
    await page.keyboard.press('Tab');
    await expect(
      page.getByRole('link', { name: 'Saltar al contenido' }),
    ).toBeFocused();
    await page.keyboard.press('Enter');
    await expect(page.locator('#bc-main')).toBeFocused();
    const trigger = page.getByRole('button', {
      name: 'Abrir menú',
      exact: true,
    });
    await trigger.focus();
    await page.keyboard.press('Enter');
    const dialog = page.getByRole('dialog');
    await expect(dialog).toBeVisible();
    for (let i = 0; i < 12; i++) {
      await page.keyboard.press('Tab');
      expect(
        await page.evaluate(() => !!document.activeElement?.closest('dialog')),
      ).toBe(true);
    }
    await page.keyboard.press('Escape');
    await expect(dialog).not.toBeVisible();
    await expect(trigger).toBeFocused();
    await page.keyboard.press('Enter');
    await dialog.getByRole('link', { name: /Proyectos/ }).click();
    await expect(dialog).not.toBeVisible();
    await expect(page.locator('.bc-nav')).toHaveAttribute(
      'data-active',
      'bc-work',
    );
    await expect(page.locator('.bc-nav')).toHaveCSS(
      'background-color',
      'rgb(11, 13, 16)',
    );
  });
  test(`Beyond ${concept} / English persistence, CV and touch navigation`, async ({
    browser,
  }) => {
    const context = await browser.newContext({
      hasTouch: true,
      viewport: { width: 390, height: 844 },
    });
    const page = await context.newPage();
    await page.goto(`http://127.0.0.1:5174/design-lab?concept=${concept}`);
    await ready(page);
    await page.getByRole('button', { name: 'Abrir menú', exact: true }).tap();
    const dialog = page.getByRole('dialog');
    await dialog.getByRole('button', { name: 'English', exact: true }).tap();
    await expect(page.locator('.bc-lab')).toHaveAttribute('lang', 'en');
    await expect(
      dialog.getByRole('link', { name: /Download CV/ }),
    ).toHaveAttribute('download', '');
    await dialog.getByRole('button', { name: 'Close menu', exact: true }).tap();
    await page.reload();
    await ready(page);
    await expect(page.locator('.bc-lab')).toHaveAttribute('lang', 'en');
    await page.getByRole('button', { name: 'Open menu', exact: true }).tap();
    await page
      .getByRole('dialog')
      .getByRole('link', { name: /Projects/ })
      .tap();
    await expect(page.locator('.bc-nav')).toHaveAttribute(
      'data-active',
      'bc-work',
    );
    await context.close();
  });
  test(`Beyond ${concept} / reduced motion and variant controls`, async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto(`/design-lab?concept=${concept}`);
    await ready(page);
    await expect(page.locator('.bc-portrait img')).toHaveCSS(
      'transform',
      'none',
    );
    if (concept === 'a1') {
      const button = page.getByRole('button', {
        name: 'Contraste del retrato',
      });
      await button.click();
      await expect(button).toHaveAttribute('aria-pressed', 'true');
      await expect(page.locator('.bc-hero')).toHaveClass(/is-deep-ink/);
    }
    if (concept === 'a2') {
      await expect(
        page.getByRole('button', { name: 'Movimiento reducido activo' }),
      ).toBeDisabled();
      await page.mouse.wheel(0, 250);
      await expect(page.locator('.bc-portrait img')).toHaveCSS(
        'transform',
        'none',
      );
    }
    if (concept === 'a3') {
      const button = page.getByRole('button', {
        name: 'Alinear composición',
        exact: true,
      });
      await button.click();
      await expect(
        page.getByRole('button', { name: 'Liberar composición', exact: true }),
      ).toHaveAttribute('aria-pressed', 'true');
      await expect(page.locator('.bc-hero')).toHaveClass(/is-aligned/);
    }
    expect(
      await page.locator('.bc-lab').evaluate((e) =>
        Array.from(e.querySelectorAll('*')).every((node) =>
          getComputedStyle(node)
            .transitionDuration.split(',')
            .every((value) => parseFloat(value) === 0),
        ),
      ),
    ).toBe(true);
  });
  test(`Beyond ${concept} / real product preview switching`, async ({
    page,
  }) => {
    await page.goto(`/design-lab?concept=${concept}`);
    await ready(page);
    const picker = page.getByRole('group', { name: 'Vista de la plataforma' });
    await picker.getByRole('button', { name: 'Móvil', exact: true }).click();
    await expect(page.locator('.bc-product-stage')).toHaveAttribute(
      'data-view',
      'mobile',
    );
    await expect(page.locator('.bc-device-desktop')).not.toBeVisible();
    await expect(
      page.getByRole('img', {
        name: 'Captura original de la página pública de Kodetto.Ai en móvil',
      }),
    ).toBeVisible();
    await picker
      .getByRole('button', { name: 'Escritorio', exact: true })
      .click();
    await expect(page.locator('.bc-device-desktop')).toBeVisible();
    await expect(
      page.getByRole('link', { name: 'Explorar Kodetto.Ai', exact: true }),
    ).toHaveAttribute('href', '/proyectos/kodetto-ai');
  });
}
test('Beyond desktop / bounded magnetic link, active links and default evolution', async ({
  page,
}) => {
  await page.goto('/design-lab');
  await ready(page);
  await expect(page.locator('.bc-lab')).toHaveAttribute(
    'data-variant',
    'signature',
  );
  const link = page.locator('.bc-hero-cta');
  await link.scrollIntoViewIfNeeded();
  const box = await link.boundingBox();
  if (!box) throw Error('Missing CTA');
  await page.mouse.move(box.x + box.width - 5, box.y + box.height - 5);
  await expect
    .poll(async () => link.evaluate((e) => getComputedStyle(e).transform))
    .not.toBe('none');
  const offsets = await link.evaluate((e) => {
    const matrix = new DOMMatrix(getComputedStyle(e).transform);
    return [Math.abs(matrix.m41), Math.abs(matrix.m42)];
  });
  expect(offsets.every((value) => value <= 6.1)).toBe(true);
  await page.mouse.move(0, 0);
  await link.focus();
  await page.keyboard.press('Enter');
  await expect(page.locator('.bc-nav')).toHaveAttribute(
    'data-active',
    'bc-work',
  );
  await expect(
    page.locator('.bc-desktop-nav a[href="#bc-work"]'),
  ).toHaveAttribute('aria-current', 'location');
  await page.evaluate(() => scrollTo({ top: 0, behavior: 'instant' }));
  await expect(page.locator('.bc-nav')).toHaveAttribute(
    'data-active',
    'bc-hero',
  );
  await page
    .getByRole('link', { name: 'A.2 / Cinematic Editorial', exact: true })
    .click();
  await ready(page);
  await expect(page.locator('.bc-lab')).toHaveAttribute(
    'data-variant',
    'cinematic',
  );
  await page.locator('.bc-hero-cta').click();
  await expect(page.locator('.bc-nav')).toHaveAttribute(
    'data-active',
    'bc-work',
  );
  await page.evaluate(() => scrollTo({ top: 0, behavior: 'instant' }));
  await expect(page.locator('.bc-nav')).toHaveAttribute(
    'data-active',
    'bc-hero',
  );
});
