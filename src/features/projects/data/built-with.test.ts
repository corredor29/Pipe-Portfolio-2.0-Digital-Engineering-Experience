import { describe, expect, it } from 'vitest';
import { builtWith } from './built-with';

describe('projects built with a technology', () => {
  it('lists up to three, most important first', () => {
    const found = builtWith('C#');
    expect(found).toHaveLength(3);
    expect(found[0]!.slug).toBe('kodetto-ai');
  });

  it('finds the only project that uses Oracle', () => {
    expect(builtWith('Oracle').map((p) => p.slug)).toEqual(['nexusodonto']);
  });

  it('is empty when no project names the technology', () => {
    expect(builtWith('ASP.NET Core')).toEqual([]);
  });
});
