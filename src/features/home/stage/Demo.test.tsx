import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { act, fireEvent, render, screen } from '@testing-library/react';
import i18n from '@/i18n';
import { Demo } from './Demo';

const press = (name: string) =>
  fireEvent.click(screen.getByRole('button', { name }));
const finish = () => act(() => vi.advanceTimersByTime(6000));

beforeEach(() => {
  vi.useFakeTimers();
});
afterEach(async () => {
  vi.useRealTimers();
  await act(() => i18n.changeLanguage('es'));
});

describe('Kodetto demo', () => {
  it('accepts a quote once and ignores the second click', () => {
    render(<Demo />);
    press('Aceptar cotización');
    finish();
    expect(
      screen.getByText('Propuesta aceptada. Sigue el contrato.'),
    ).toBeVisible();
    press('Aceptar otra vez');
    finish();
    expect(screen.getByText('Sin cambios. No se duplica nada.')).toBeVisible();
    expect(
      screen.queryByText('Propuesta aceptada. Sigue el contrato.'),
    ).toBeNull();
  });

  it('rejects an expired quote', () => {
    render(<Demo />);
    press('Probar una vencida');
    finish();
    expect(
      screen.getByText('No se acepta. Puede pedir una actualización.'),
    ).toBeVisible();
  });

  it('reports each run to the scene and releases it at the end', () => {
    const onRun = vi.fn();
    render(<Demo onRun={onRun} step={100} />);
    press('Aceptar cotización');
    expect(onRun).toHaveBeenLastCalledWith(
      expect.objectContaining({ stop: 3, bad: false, step: 100 }),
    );
    finish();
    expect(onRun).toHaveBeenLastCalledWith(null);
  });

  it('starts over when the language changes halfway', async () => {
    const { container } = render(<Demo />);
    press('Aceptar cotización');
    expect(container.querySelectorAll('li')).toHaveLength(1);
    await act(() => i18n.changeLanguage('en'));
    finish();
    expect(container.querySelectorAll('li')).toHaveLength(0);
    expect(
      screen.getByRole('button', { name: 'Accept the quote' }),
    ).toBeEnabled();
  });
});
