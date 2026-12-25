import { describe, expect, it } from 'vitest';
import { jumpAt } from './jump';

describe('the hedgehog jump off the cover', () => {
  it('rests on the shoulder with no pipe before scrolling', () => {
    expect(jumpAt(0)).toEqual({ t: 0, lift: 0, spin: 0, pipe: 0, gone: false });
  });

  it('flies above both ends halfway, with the pipe already up', () => {
    const mid = jumpAt(0.35);
    expect(mid.lift).toBeGreaterThan(0.8);
    expect(mid.pipe).toBe(1);
    expect(mid.gone).toBe(false);
  });

  it('dives head first into the pipe and disappears', () => {
    const end = jumpAt(0.75);
    expect(end.t).toBe(1);
    expect(Math.abs(end.spin)).toBeGreaterThan(2.5);
    expect(end.gone).toBe(true);
  });

  it('takes the pipe away before Kodetto appears', () => {
    expect(jumpAt(1.2).pipe).toBe(0);
  });
});
