import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createMemoryRouter, RouterProvider } from 'react-router';
import { routeObjects } from '@/app/router';
import { AppProviders } from '@/app/providers/AppProviders';
import i18n from '@/i18n';
function renderRoute(path = '/') {
  const router = createMemoryRouter(routeObjects, { initialEntries: [path] });
  render(
    <AppProviders>
      <RouterProvider router={router} />
    </AppProviders>,
  );
  return router;
}
beforeEach(async () => {
  await i18n.changeLanguage('es');
});
describe('Application routes and language', () => {
  it('renders home and navigates using real links, updating focus and metadata', async () => {
    renderRoute();
    expect(
      await screen.findByRole('heading', {
        level: 1,
        name: 'Felipe Corredor. Beyond Code',
      }),
    ).toBeVisible();
    await userEvent.click(
      screen.getAllByRole('link', { name: 'Proyectos' })[0]!,
    );
    const heading = await screen.findByRole('heading', {
      level: 1,
      name: 'Proyectos',
    });
    expect(heading).toHaveFocus();
    expect(
      await screen.findByRole('link', { name: 'Kodetto.Ai' }),
    ).toBeVisible();
    await waitFor(() =>
      expect(document.title).toBe('Proyectos | Felipe Corredor'),
    );
  });
  it('switches language, updates document lang and persists the preference', async () => {
    renderRoute();
    await screen.findByRole('heading', { level: 1 });
    await userEvent.click(
      screen.getAllByRole('button', { name: 'EN, English' })[0]!,
    );
    expect(
      await screen.findByRole('link', { name: 'See my work' }),
    ).toBeVisible();
    expect(document.documentElement.lang).toBe('en');
    expect(localStorage.getItem('portfolio-language')).toBe('en');
  });
  it.each(['/missing', '/proyectos/unknown'])(
    'shows a usable 404 at %s',
    async (path) => {
      renderRoute(path);
      expect(
        await screen.findByRole('heading', {
          level: 1,
          name: 'Página no encontrada',
        }),
      ).toBeVisible();
      expect(
        screen.getByRole('link', { name: 'Volver al inicio' }),
      ).toHaveAttribute('href', '/');
      expect(document.querySelector('meta[name="robots"]')).toHaveAttribute(
        'content',
        'noindex, follow',
      );
    },
  );
  it.each([
    ['/sobre-mi', 'Sobre mí'],
    ['/contacto', '¿Construimos algo?'],
    ['/proyectos/autotaller-manager', 'AutoTaller'],
  ])('loads an internal route directly: %s', async (path, title) => {
    renderRoute(path);
    expect(
      await screen.findByRole('heading', { level: 1, name: title }),
    ).toBeVisible();
  });
});
