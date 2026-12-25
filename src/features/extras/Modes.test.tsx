import { beforeEach, describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router';
import { Modes } from './Modes';

const show = () =>
  render(
    <MemoryRouter>
      <Modes />
    </MemoryRouter>,
  );
beforeEach(() => {
  localStorage.clear();
  delete document.documentElement.dataset.audience;
});

describe('recruiter and developer modes', () => {
  it('starts in developer mode, with nothing hidden', () => {
    show();
    expect(screen.getByRole('button', { name: 'Programador' })).toHaveAttribute(
      'aria-pressed',
      'true',
    );
    expect(document.documentElement.dataset.audience).toBeUndefined();
    expect(screen.queryByRole('link', { name: 'Descargar CV' })).toBeNull();
  });

  it('marks the page for recruiters and brings the resume and contact close', async () => {
    show();
    await userEvent.click(screen.getByRole('button', { name: 'Reclutador' }));
    expect(document.documentElement.dataset.audience).toBe('recruiter');
    expect(screen.getByRole('link', { name: 'Descargar CV' })).toHaveAttribute(
      'href',
      '/documents/HojaDeVida_FelipeCorredor.pdf',
    );
    expect(screen.getByRole('link', { name: 'Contactar' })).toHaveAttribute(
      'href',
      '/contacto',
    );
  });

  it('remembers the choice on the next visit', async () => {
    const first = show();
    await userEvent.click(screen.getByRole('button', { name: 'Reclutador' }));
    first.unmount();
    delete document.documentElement.dataset.audience;
    show();
    expect(screen.getByRole('button', { name: 'Reclutador' })).toHaveAttribute(
      'aria-pressed',
      'true',
    );
    expect(document.documentElement.dataset.audience).toBe('recruiter');
  });
});
