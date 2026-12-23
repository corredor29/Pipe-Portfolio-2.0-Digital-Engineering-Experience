import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router';
import { Minis } from './Minis';
const show = () =>
  render(
    <MemoryRouter>
      <Minis />
    </MemoryRouter>,
  );
const pick = (name: string) =>
  userEvent.click(screen.getByRole('button', { name }));
describe('Small projects', () => {
  it('lists eleven projects and opens one at a time', async () => {
    const { container } = show();
    expect(container.querySelectorAll('.m-pick')).toHaveLength(11);
    expect(screen.getAllByRole('article')).toHaveLength(1);
    await pick('CleanShop');
    expect(screen.getAllByRole('article')).toHaveLength(1);
    expect(screen.getByText(/límite de peticiones por IP/)).toBeVisible();
    expect(
      screen.getByRole('link', { name: 'Ver código de CleanShop en GitHub' }),
    ).toHaveAttribute('href', 'https://github.com/corredor29/CleanShop2026');
    expect(screen.getByRole('button', { name: 'CleanShop' })).toHaveAttribute(
      'aria-expanded',
      'true',
    );
    expect(
      container.querySelectorAll('.m-pick[aria-expanded="true"]'),
    ).toHaveLength(1);
  });
  it('shows the program each hand sign opens', async () => {
    show();
    await pick('Hand Tracking');
    await pick('Mano abierta');
    expect(screen.getByText(/Terminal/)).toBeVisible();
    await pick('4 dedos');
    expect(screen.getByText(/Spotify/)).toBeVisible();
  });
});
