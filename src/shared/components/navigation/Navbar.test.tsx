import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router';
import { MotionModeProvider } from '@/shared/motion/MotionMode';
import { Navbar } from './Navbar';
const show = (path: string) =>
  render(
    <MotionModeProvider>
      <MemoryRouter initialEntries={[path]}>
        <Navbar />
      </MemoryRouter>
    </MotionModeProvider>,
  );
const webgl = () =>
  vi
    .spyOn(HTMLCanvasElement.prototype, 'getContext')
    .mockReturnValue({} as never);
describe('Navbar', () => {
  it('offers the motion switch on the home page only', async () => {
    webgl();
    show('/');
    await userEvent.click(
      screen.getByRole('button', { name: 'Sin movimiento' }),
    );
    expect(screen.getByRole('button', { name: 'Activar 3D' })).toHaveAttribute(
      'aria-pressed',
      'true',
    );
  });
  it('hides the motion switch elsewhere', () => {
    webgl();
    show('/proyectos');
    expect(screen.queryByRole('button', { name: 'Sin movimiento' })).toBeNull();
  });
  it('hides the motion switch when the device cannot show 3D', () => {
    show('/');
    expect(screen.queryByRole('button', { name: 'Activar 3D' })).toBeNull();
  });
  it('does not link to the empty experience section', () => {
    show('/');
    expect(screen.queryByRole('link', { name: 'Trayectoria' })).toBeNull();
  });
});
