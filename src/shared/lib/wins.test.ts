import { beforeEach, describe, expect, it, vi } from 'vitest';
import { GAMES, onWins, win, wins } from './wins';

beforeEach(() => localStorage.clear());

describe('challenges the visitor has beaten', () => {
  it('starts empty and remembers each game once', () => {
    expect(wins()).toEqual([]);
    win('smart');
    win('smart');
    win('pingpong');
    expect(wins()).toEqual(['smart', 'pingpong']);
    expect(GAMES).toHaveLength(3);
  });

  it('tells listeners only when something new is won', () => {
    const heard = vi.fn();
    const stop = onWins(heard);
    win('nexus');
    win('nexus');
    expect(heard).toHaveBeenCalledTimes(1);
    stop();
    win('smart');
    expect(heard).toHaveBeenCalledTimes(1);
  });

  it('ignores a damaged record', () => {
    localStorage.setItem('portfolio-wins', '{nope');
    expect(wins()).toEqual([]);
  });
});
