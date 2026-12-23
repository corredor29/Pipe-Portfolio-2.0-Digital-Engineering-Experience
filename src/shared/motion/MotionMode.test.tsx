import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { act, render, screen } from '@testing-library/react';
import { MotionModeProvider, useMotionMode } from './MotionMode';
let reduced = false;
function Probe() {
  const { still, locked, setStill, lock } = useMotionMode();
  return (
    <>
      <output>{`${still ? 'still' : 'moving'} ${locked ? 'locked' : 'free'}`}</output>
      <button onClick={() => setStill(!still)}>toggle</button>
      <button onClick={lock}>lock</button>
    </>
  );
}
const show = () =>
  render(
    <MotionModeProvider>
      <Probe />
    </MotionModeProvider>,
  );
const click = (name: string) =>
  act(() => screen.getByRole('button', { name }).click());
beforeEach(() => {
  reduced = false;
  localStorage.clear();
  vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(
    {} as never,
  );
  vi.spyOn(window, 'matchMedia').mockImplementation(
    (media) =>
      ({
        matches: reduced && media.includes('reduce'),
        media,
        addEventListener: () => {},
        removeEventListener: () => {},
      }) as unknown as MediaQueryList,
  );
});
afterEach(() => {
  Reflect.deleteProperty(navigator, 'connection');
});
describe('MotionMode', () => {
  it('moves by default and marks the document', () => {
    show();
    expect(screen.getByRole('status')).toHaveTextContent('moving free');
    expect(document.documentElement.dataset.still).toBe('false');
  });
  it('follows the system preference', () => {
    reduced = true;
    show();
    expect(screen.getByRole('status')).toHaveTextContent('still free');
    expect(document.documentElement.dataset.still).toBe('true');
  });
  it('lets the person override the system and remembers it', () => {
    reduced = true;
    const { unmount } = show();
    click('toggle');
    expect(screen.getByRole('status')).toHaveTextContent('moving');
    expect(localStorage.getItem('portfolio-motion')).toBe('on');
    unmount();
    show();
    expect(screen.getByRole('status')).toHaveTextContent('moving');
  });
  it('stays still and locked when saving data', () => {
    Object.defineProperty(navigator, 'connection', {
      configurable: true,
      value: { saveData: true },
    });
    show();
    expect(screen.getByRole('status')).toHaveTextContent('still locked');
  });
  it('stays still and locked without WebGL', () => {
    vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(null);
    show();
    expect(screen.getByRole('status')).toHaveTextContent('still locked');
  });
  it('can be locked when the 3D scene fails', () => {
    show();
    click('lock');
    expect(screen.getByRole('status')).toHaveTextContent('still locked');
  });
  it('works when storage is unavailable', () => {
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new Error('blocked');
    });
    vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
      throw new Error('blocked');
    });
    show();
    click('toggle');
    expect(screen.getByRole('status')).toHaveTextContent('still');
  });
});
