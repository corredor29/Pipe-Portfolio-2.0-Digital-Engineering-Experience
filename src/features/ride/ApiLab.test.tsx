import { beforeEach, describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ApiLab } from './ApiLab';

const Vender = vi.fn((stock: number, amount: number) =>
  amount <= 0
    ? 'ArgumentException|Amount to decrease must be greater than 0.'
    : amount > stock
      ? 'InvalidOperationException|Insufficient stock to decrease the requested amount.'
      : `ok|${stock - amount}`,
);
vi.mock('./rules', () => ({ rules: () => Promise.resolve({ Vender }) }));

beforeEach(() => Vender.mockClear());

describe('the API lab', () => {
  it('sells through the C# and lowers the stock', async () => {
    render(<ApiLab />);
    await userEvent.click(screen.getByRole('button', { name: 'Enviar' }));
    expect(await screen.findByText('201')).toBeVisible();
    expect(Vender).toHaveBeenCalledWith(5, 1);
    expect(screen.getByText(/Stock: 4/)).toBeVisible();
  });

  it('shows the 409 and the C# line that refused', async () => {
    render(<ApiLab />);
    await userEvent.click(screen.getByRole('button', { name: 'Pedir de más' }));
    await userEvent.click(screen.getByRole('button', { name: 'Enviar' }));
    expect(await screen.findByText('409')).toBeVisible();
    expect(
      document.querySelector('.lab-code [data-hit="true"]'),
    ).toHaveTextContent(/InvalidOperationException/);
  });

  it('stops text that is not a number without calling the C#', async () => {
    render(<ApiLab />);
    await userEvent.click(
      screen.getByRole('button', { name: 'Texto por número' }),
    );
    await userEvent.click(screen.getByRole('button', { name: 'Enviar' }));
    expect(await screen.findByText('400')).toBeVisible();
    expect(Vender).not.toHaveBeenCalled();
    expect(screen.getByText(/no llegó al C#/)).toBeVisible();
  });
});
