import { afterEach, describe, expect, it } from 'vitest';
import { act, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router';
import i18n from '@/i18n';
import { projects } from '../data/projects.data';
import { World } from './World';
const find = (id: string) => projects.find((project) => project.id === id)!;
const show = (id: string) =>
  render(
    <MemoryRouter>
      <World project={find(id)} heading="h2" />
    </MemoryRouter>,
  );
afterEach(async () => {
  await act(() => i18n.changeLanguage('es'));
});
describe('World', () => {
  it('switches the visible capture with its tabs', async () => {
    const { container } = show('smart');
    const visible = () =>
      container.querySelectorAll('.w-frame img:not([aria-hidden="true"])');
    const tabs = within(
      screen.getByRole('group', { name: 'Pantallas de SmartInventory' }),
    ).getAllByRole('button');
    const first = visible()[0];
    expect(visible()).toHaveLength(1);
    expect(tabs[0]).toHaveAttribute('aria-pressed', 'true');
    await userEvent.click(tabs[1]!);
    expect(visible()).toHaveLength(1);
    expect(visible()[0]).not.toBe(first);
    expect(tabs[0]).toHaveAttribute('aria-pressed', 'false');
    expect(tabs[1]).toHaveAttribute('aria-pressed', 'true');
  });
  it('leaves no empty space when there is no fact', () => {
    const { container } = show('kodetto');
    expect(container.querySelector('.w-fact')).toBeNull();
    expect(show('smart').container.querySelector('.w-fact')).not.toBeNull();
  });
  it('names every GitHub link after its project in both languages', async () => {
    show('smart');
    expect(
      screen.getByRole('link', { name: 'Backend de SmartInventory en GitHub' }),
    ).toHaveAttribute('href', expect.stringContaining('github.com'));
    await act(() => i18n.changeLanguage('en'));
    expect(
      screen.getByRole('link', { name: 'Backend, SmartInventory on GitHub' }),
    ).toBeInTheDocument();
  });
  it('links to its own page', () => {
    show('zentra');
    expect(
      screen.getByRole('link', { name: 'Ver el proyecto Zentra' }),
    ).toHaveAttribute('href', '/proyectos/zentra');
  });
  it.each(projects.filter((p) => p.tier !== 'mini').map((p) => p.id))(
    'renders %s with one heading',
    (id) => {
      show(id);
      expect(
        screen.getByRole('heading', { level: 2, name: find(id).name.es }),
      ).toBeInTheDocument();
    },
  );
  it('downloads the Zentra app instead of opening another tab', () => {
    show('zentra');
    const link = screen.getByRole('link', { name: 'Descargar APK' });
    expect(link).toHaveAttribute('download');
    expect(link).not.toHaveAttribute('target');
  });
});
