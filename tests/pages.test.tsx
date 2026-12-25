import { beforeEach, describe, expect, it } from 'vitest';
import {
  fireEvent,
  render,
  screen,
  waitFor,
  within,
} from '@testing-library/react';
import { createMemoryRouter, RouterProvider } from 'react-router';
import { routeObjects } from '@/app/router';
import { AppProviders } from '@/app/providers/AppProviders';
import { projects } from '@/features/projects';
import i18n from '@/i18n';
import { sitemapPaths } from '../scripts/sitemap-paths';
function open(path: string) {
  const router = createMemoryRouter(routeObjects, { initialEntries: [path] });
  render(
    <AppProviders>
      <RouterProvider router={router} />
    </AppProviders>,
  );
  return router;
}
const title = (name: string) =>
  screen.findByRole('heading', { level: 1, name });
beforeEach(async () => {
  await i18n.changeLanguage('es');
});
describe('Project pages', () => {
  it.each(projects.map((p) => [p.slug, p.name.es] as const))(
    'opens %s with a single title',
    async (slug, name) => {
      open(`/proyectos/${slug}`);
      expect(await title(name)).toBeVisible();
      expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1);
      expect(
        screen.getByRole('navigation', { name: 'Otros proyectos' }),
      ).toBeInTheDocument();
    },
  );
  it('redirects the old tasks API address', async () => {
    const router = open('/proyectos/task-manager-api');
    await title('Reserva de salas');
    expect(router.state.location.pathname).toBe('/proyectos/reserva-de-salas');
  });
  it('explains the architecture only where it is known', async () => {
    open('/proyectos/smartinventory');
    await title('SmartInventory');
    expect(
      screen.getByRole('heading', { name: 'Arquitectura' }),
    ).toBeInTheDocument();
  });
  it('leaves the architecture out when it is not documented', async () => {
    open('/proyectos/jarvis');
    await title('Jarvis');
    expect(screen.queryByRole('heading', { name: 'Arquitectura' })).toBeNull();
  });
  it('lists the 24 current addresses in the sitemap', () => {
    expect(new Set(sitemapPaths).size).toBe(24);
    expect(sitemapPaths).toContain('/proyectos/reserva-de-salas');
    expect(sitemapPaths).not.toContain('/proyectos/task-manager-api');
  });
});
describe('Project index', () => {
  it('has one row per project with its sentence and technologies', async () => {
    open('/proyectos');
    await title('Proyectos');
    const rows = within(screen.getByRole('main')).getAllByRole('listitem');
    expect(rows).toHaveLength(20);
    projects.forEach((project, i) => {
      const row = within(rows[i]!);
      expect(row.getByRole('link', { name: project.name.es })).toHaveAttribute(
        'href',
        `/proyectos/${project.slug}`,
      );
      expect(row.getByText(project.what.es)).toBeInTheDocument();
      expect(
        row.getByText(project.technologies.join(', ')),
      ).toBeInTheDocument();
    });
  });
});
describe('Personal pages', () => {
  it.each(['/', '/sobre-mi', '/contacto', '/missing'])(
    'never shows pending information at %s',
    async (path) => {
      open(path);
      await screen.findByRole('heading', { level: 1 });
      expect(document.body.textContent).not.toMatch(/pendiente de docu/i);
    },
  );
  it('shows the experience and education of the resume', async () => {
    open('/sobre-mi');
    await title('Sobre mí');
    const work = screen.getByRole('region', { name: 'Experiencia' });
    expect(within(work).getAllByRole('listitem')).toHaveLength(3);
    expect(
      within(work).getByRole('link', { name: 'NexusOdonto' }),
    ).toHaveAttribute('href', '/proyectos/nexusodonto');
    const studies = screen.getByRole('region', { name: 'Formación' });
    expect(studies).toHaveTextContent('Campuslands');
    expect(studies).toHaveTextContent('2025–2026');
  });
  it('shows seven recommendations with name and text, without photos', async () => {
    open('/sobre-mi');
    await title('Sobre mí');
    const section = screen.getByRole('region', { name: 'Recomendaciones' });
    const quotes = within(section).getAllByRole('figure');
    expect(quotes).toHaveLength(7);
    for (const quote of quotes)
      expect(quote.querySelector('p')!.textContent!.length).toBeGreaterThan(40);
    expect(within(section).queryByRole('img')).toBeNull();
  });
  it('ends the home page with the contact section once the visitor moves', async () => {
    open('/');
    await waitFor(() =>
      expect(document.getElementById('contacto')).not.toBeNull(),
    );
    fireEvent.scroll(window);
    const heading = await screen.findByRole('heading', {
      level: 2,
      name: '¿Construimos algo?',
    });
    const section = heading.closest('section')!;
    expect(section).toHaveAttribute('id', 'contacto');
    expect(screen.getByRole('main').contains(section)).toBe(true);
    expect(
      within(section).getByRole('link', { name: 'Descargar CV' }),
    ).toHaveAttribute('href', '/documents/HojaDeVida_FelipeCorredor.pdf');
  });
  it('translates the contact title', async () => {
    await i18n.changeLanguage('en');
    open('/contacto');
    expect(await title('Shall we build something?')).toBeVisible();
    await waitFor(() =>
      expect(document.title).toBe('Contact | Felipe Corredor'),
    );
  });
});
