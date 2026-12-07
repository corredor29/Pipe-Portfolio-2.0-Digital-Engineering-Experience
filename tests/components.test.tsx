import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Button } from '@/shared/components/ui/Button';
import { IconButton } from '@/shared/components/ui/IconButton';
import { VisuallyHidden } from '@/shared/components/ui/VisuallyHidden';
import { ErrorBoundary } from '@/shared/components/feedback/ErrorBoundary';
import { Spinner } from '@/shared/components/feedback/Spinner';
import { Skeleton } from '@/shared/components/feedback/Skeleton';
import { SkipLink } from '@/shared/components/navigation/SkipLink';
import i18n from '@/i18n';
describe('Shared foundations', () => {
  it('supports keyboard activation and disables repeated actions', async () => {
    const click = vi.fn();
    const { rerender } = render(<Button onClick={click}>Continue</Button>);
    await userEvent.tab();
    await userEvent.keyboard('{Enter}');
    expect(click).toHaveBeenCalledOnce();
    rerender(
      <Button onClick={click} disabled>
        Continue
      </Button>,
    );
    await userEvent.click(screen.getByRole('button'));
    expect(click).toHaveBeenCalledOnce();
  });
  it('provides accessible names for icon actions and hidden text', () => {
    render(
      <>
        <IconButton aria-label="Close">
          <span aria-hidden="true">×</span>
        </IconButton>
        <VisuallyHidden>Explanation</VisuallyHidden>
      </>,
    );
    expect(screen.getByRole('button', { name: 'Close' })).toBeVisible();
    expect(screen.getByText('Explanation')).toHaveClass('sr-only');
  });
  it('renders accessible loading feedback', () => {
    render(
      <>
        <Spinner />
        <Skeleton />
      </>,
    );
    expect(screen.getAllByRole('status')).toHaveLength(2);
  });
  it('makes skip navigation the first keyboard target', async () => {
    await i18n.changeLanguage('es');
    render(
      <>
        <SkipLink />
        <main id="main-content" tabIndex={-1}>
          Content
        </main>
      </>,
    );
    await userEvent.tab();
    expect(
      screen.getByRole('link', { name: 'Saltar al contenido' }),
    ).toHaveFocus();
    expect(screen.getByRole('link')).toHaveAttribute('href', '#main-content');
  });
  it('recovers render failures with a supplied fallback', () => {
    vi.spyOn(console, 'error').mockImplementation(() => {});
    function Broken(): never {
      throw new Error('test failure');
    }
    render(
      <ErrorBoundary fallback={<p>Recover</p>}>
        <Broken />
      </ErrorBoundary>,
    );
    expect(screen.getByText('Recover')).toBeVisible();
  });
});
