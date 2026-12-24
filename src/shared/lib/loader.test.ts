import { afterEach, describe, expect, it, vi } from 'vitest';
import { afterLoader } from './loader';
describe('afterLoader', () => {
  afterEach(() => document.getElementById('loader')?.remove());
  const cover = () => {
    const el = document.createElement('div');
    el.id = 'loader';
    document.body.append(el);
    return el;
  };
  it('runs at once when nothing covers the page', () => {
    const run = vi.fn();
    afterLoader(run);
    expect(run).toHaveBeenCalledOnce();
  });
  it('waits until the loading screen leaves', () => {
    const run = vi.fn();
    const el = cover();
    afterLoader(run);
    expect(run).not.toHaveBeenCalled();
    el.remove();
    window.dispatchEvent(new Event('loader:gone'));
    expect(run).toHaveBeenCalledOnce();
  });
  it('can be cancelled', () => {
    const run = vi.fn();
    cover();
    afterLoader(run)();
    window.dispatchEvent(new Event('loader:gone'));
    expect(run).not.toHaveBeenCalled();
  });
});
