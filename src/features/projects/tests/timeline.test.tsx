import { describe, expect, it } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import { Timeline } from '../components/Timeline';

describe('the timeline on the about page', () => {
  it('shows each year with its repositories, oldest first, and ends at Kodetto', () => {
    render(
      <MemoryRouter>
        <Timeline />
      </MemoryRouter>,
    );
    const first = within(screen.getByRole('region', { name: '2025' }));
    expect(first.getAllByRole('listitem')).toHaveLength(4);
    expect(first.getByText('4 repositorios')).toBeVisible();
    const last = within(screen.getByRole('region', { name: '2026' }));
    expect(last.getByRole('link', { name: 'SmartInventory' })).toHaveAttribute(
      'href',
      '/proyectos/smartinventory',
    );
    expect(last.getByText(/1 jul/)).toBeVisible();
    const now = within(screen.getByRole('region', { name: 'Ahora' }));
    expect(now.getByRole('link', { name: 'Kodetto.Ai' })).toBeVisible();
  });
});
