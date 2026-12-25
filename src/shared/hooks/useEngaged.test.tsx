import { afterEach, describe, expect, it, vi } from 'vitest';
import { act, fireEvent, renderHook } from '@testing-library/react';
import { askedForTerminal, resetEngaged, useEngaged } from './useEngaged';

afterEach(() => {
  vi.useRealTimers();
  resetEngaged();
});

describe('waiting for the visitor before loading the extras', () => {
  it('is false on arrival and true after the first scroll', () => {
    const { result } = renderHook(() => useEngaged());
    expect(result.current).toBe(false);
    fireEvent.scroll(window);
    expect(result.current).toBe(true);
  });

  it('does not wait forever for someone who only reads', () => {
    vi.useFakeTimers();
    const { result } = renderHook(() => useEngaged());
    act(() => void vi.advanceTimersByTime(6000));
    expect(result.current).toBe(true);
  });

  it('remembers a Ctrl+K pressed before the terminal arrived, once', () => {
    renderHook(() => useEngaged());
    fireEvent.keyDown(window, { key: 'k', ctrlKey: true });
    expect(askedForTerminal()).toBe(true);
    expect(askedForTerminal()).toBe(false);
  });

  it('does not make someone who followed an anchor wait', () => {
    window.location.hash = '#contacto';
    expect(renderHook(() => useEngaged()).result.current).toBe(true);
    window.location.hash = '';
  });

  it('stays true for every later page', () => {
    renderHook(() => useEngaged());
    fireEvent.pointerDown(window);
    expect(renderHook(() => useEngaged()).result.current).toBe(true);
  });
});
