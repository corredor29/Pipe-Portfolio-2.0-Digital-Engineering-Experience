import { describe, it, expect } from 'vitest';
import { existsSync } from 'node:fs';
import { projects, findProject } from '../data/projects.data';
describe('Project content integrity', () => {
  it('contains the five requested projects and all six historical cases', () => {
    expect(
      projects
        .filter((project) => !project.historical)
        .map((project) => project.name),
    ).toEqual(
      expect.arrayContaining([
        'Kodetto.Ai',
        'AutoTallerManager',
        'NexusOdonto',
        'SmartInventory',
        'Gestor de vuelos',
      ]),
    );
    expect(projects.filter((project) => project.historical)).toHaveLength(6);
  });
  it('uses unique identifiers and slugs', () => {
    expect(new Set(projects.map((project) => project.id)).size).toBe(
      projects.length,
    );
    expect(new Set(projects.map((project) => project.slug)).size).toBe(
      projects.length,
    );
  });
  it('features Kodetto without inventing results or dates', () => {
    expect(
      projects
        .filter((project) => project.featured)
        .map((project) => project.name),
    ).toEqual(['Kodetto.Ai']);
    const project = findProject('kodetto-ai');
    expect(project?.results).toEqual([]);
    expect(project?.date).toBeNull();
    expect(project?.status).toBe('pending-documentation');
  });
  it('provides both languages and dimensioned, preserved images', () => {
    for (const project of projects) {
      expect(project.summary.es).not.toBe('');
      expect(project.summary.en).not.toBe('');
      for (const image of project.gallery) {
        expect(existsSync(`src/assets/projects/${image.src}`)).toBe(true);
        expect(image.width).toBeGreaterThan(0);
        expect(image.height).toBeGreaterThan(0);
      }
    }
  });
});
