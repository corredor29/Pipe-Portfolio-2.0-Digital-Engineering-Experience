import { afterEach, describe, expect, it } from 'vitest';
import { act, fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import i18n from '@/i18n';
import { TECH } from '@/shared/components/tech/tech.data';
import { HeroFoot } from './HeroFoot';
import { FACTS, factFor } from './facts.data';
const next = () => screen.getByRole('button', { name: /otro dato|another/i });
afterEach(async () => {
  await act(() => i18n.changeLanguage('es'));
});
describe('Hero facts', () => {
  it('walks through the six facts and returns to the first', async () => {
    const { container } = render(<HeroFoot still />);
    const shown = () => container.querySelector('.fact')!.textContent;
    const first = shown();
    const seen = new Set([first]);
    for (let i = 0; i < 5; i++) {
      await userEvent.click(next());
      seen.add(shown());
    }
    expect(seen.size).toBe(6);
    await userEvent.click(next());
    expect(shown()).toBe(first);
  });
  it('tells what was built with the technology under the mouse', () => {
    const { container } = render(<HeroFoot still />);
    fireEvent.pointerEnter(container.querySelector('[data-name="Oracle"]')!, {
      pointerType: 'mouse',
    });
    expect(container.querySelector('.fact')).toHaveTextContent(/NexusOdonto/);
  });
  it('links to the projects built with the technology under the mouse', () => {
    const { container } = render(<HeroFoot still />);
    fireEvent.pointerEnter(container.querySelector('[data-name="Oracle"]')!, {
      pointerType: 'mouse',
    });
    expect(screen.getByRole('link', { name: 'NexusOdonto' })).toHaveAttribute(
      'href',
      '/proyectos/nexusodonto',
    );
  });
  it('keeps those links while the mouse travels from the ball to them', () => {
    const { container } = render(<HeroFoot still />);
    fireEvent.pointerEnter(container.querySelector('[data-name="Oracle"]')!, {
      pointerType: 'mouse',
    });
    fireEvent.pointerLeave(container.querySelector('.pile')!, {
      pointerType: 'mouse',
    });
    expect(screen.getByRole('link', { name: 'NexusOdonto' })).toBeVisible();
  });
  it('has a real fact, in both languages, for every technology', () => {
    for (const { name } of TECH) {
      const { key } = factFor(name);
      const es = i18n.t(`stage:facts.${key}`, { lng: 'es' });
      const en = i18n.t(`stage:facts.${key}`, { lng: 'en' });
      expect(es, name).not.toContain('facts.');
      expect(en, name).not.toBe(es);
    }
    expect(FACTS).toHaveLength(6);
  });
  it('links to the work, the resume and the contact section', () => {
    render(<HeroFoot still />);
    expect(
      screen.getByRole('link', { name: 'Ver mi trabajo' }),
    ).toHaveAttribute('href', '#kodetto');
    expect(screen.getByRole('link', { name: 'Descargar CV' })).toHaveAttribute(
      'href',
      '/documents/HojaDeVida_FelipeCorredor.pdf',
    );
    expect(
      screen.getByRole('link', { name: 'Estoy disponible' }),
    ).toHaveAttribute('href', '#contacto');
  });
});
