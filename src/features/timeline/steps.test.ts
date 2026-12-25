import { describe, expect, it } from 'vitest';
import { projects } from '@/features/projects';
import { CREATED, timeline } from './steps';

describe('the path from the first repository to today', () => {
  it('dates only projects that exist', () => {
    for (const id of Object.keys(CREATED))
      expect(
        projects.some((p) => p.id === id),
        id,
      ).toBe(true);
  });

  it('runs from the oldest repository to the newest, grouped by year', () => {
    const years = timeline();
    expect(years.map((y) => y.year)).toEqual(['2025', '2026']);
    expect(years[0]!.steps[0]!.project.id).toBe('coleccion');
    expect(years[0]!.steps).toHaveLength(4);
    expect(years[1]!.steps.at(-1)!.project.id).toBe('zentra');
  });

  it('leaves out what has no repository date', () => {
    const ids = timeline().flatMap((y) => y.steps.map((s) => s.project.id));
    expect(ids).not.toContain('kodetto');
    expect(ids).toHaveLength(18);
  });
});
