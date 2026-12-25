import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { act, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { win } from '@/shared/lib/wins';
import { Guide } from './Guide';

// El centro de la pantalla cae sobre el juego de la tienda.
beforeEach(() => {
  localStorage.clear();
  document.body.innerHTML =
    '<div class="ride-game game-smart"><p id="here"></p></div>' +
    '<section id="contacto"><textarea name="message"></textarea></section>';
  document.elementFromPoint = () => document.getElementById('here');
});
afterEach(() => {
  vi.useRealTimers();
  document.body.innerHTML = '';
});

describe('the hedgehog guide', () => {
  it('comments on the game and counts the challenges beaten', () => {
    render(<Guide />);
    expect(screen.getByRole('status')).toHaveTextContent(/stock/);
    expect(
      screen.getByRole('button', { name: /dice el erizo/ }),
    ).toHaveTextContent('0/3');
    act(() => win('smart'));
    expect(
      screen.getByRole('button', { name: /dice el erizo/ }),
    ).toHaveTextContent('1/3');
  });

  it('invites to write, with the message started, once all three are beaten', async () => {
    render(<Guide />);
    act(() => {
      win('smart');
      win('nexus');
      win('pingpong');
    });
    const link = screen.getByRole('link', { name: 'Escribirle' });
    expect(link).toHaveAttribute('href', '#contacto');
    await userEvent.click(link);
    expect(document.querySelector('textarea')!.value).toMatch(/tres retos/);
  });

  it('goes away when asked', async () => {
    render(<Guide />);
    await userEvent.click(
      screen.getByRole('button', { name: 'Ocultar al erizo' }),
    );
    expect(screen.queryByRole('status')).toBeNull();
  });
});
