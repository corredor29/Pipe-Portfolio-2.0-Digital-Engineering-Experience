import { describe, expect, it } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Route, Routes, useLocation } from 'react-router';
import { Terminal } from './Terminal';

function Where() {
  return <p data-testid="where">{useLocation().pathname}</p>;
}
const show = () =>
  render(
    <MemoryRouter>
      <Terminal />
      <Routes>
        <Route path="*" element={<Where />} />
      </Routes>
    </MemoryRouter>,
  );

describe('the portfolio terminal', () => {
  it('opens with Ctrl+K and closes with Escape', () => {
    show();
    expect(screen.queryByRole('dialog')).toBeNull();
    fireEvent.keyDown(window, { key: 'k', ctrlKey: true });
    expect(screen.getByRole('dialog', { name: 'Terminal' })).toBeVisible();
    fireEvent.keyDown(window, { key: 'Escape' });
    expect(screen.queryByRole('dialog')).toBeNull();
  });

  it('answers a command and keeps what was typed', async () => {
    show();
    await userEvent.click(
      screen.getByRole('button', { name: /Abrir la terminal/ }),
    );
    await userEvent.type(
      screen.getByRole('textbox', { name: 'Comando' }),
      'quien{Enter}',
    );
    expect(screen.getByRole('log')).toHaveTextContent(
      'pipe@portafolio:~$ quien',
    );
    expect(screen.getByRole('log')).toHaveTextContent(
      /Felipe Corredor · Desarrollador Full Stack/,
    );
  });

  it('goes to the project and closes', async () => {
    show();
    await userEvent.click(
      screen.getByRole('button', { name: /Abrir la terminal/ }),
    );
    await userEvent.type(
      screen.getByRole('textbox', { name: 'Comando' }),
      'abrir 2{Enter}',
    );
    expect(screen.getByTestId('where')).toHaveTextContent(
      '/proyectos/smartinventory',
    );
    expect(screen.queryByRole('dialog')).toBeNull();
  });
});
