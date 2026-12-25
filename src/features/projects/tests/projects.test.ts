import { describe, it, expect } from 'vitest';
import { existsSync } from 'node:fs';
import { findProject, projects, projectsByTier } from '../data/projects.data';
describe('Project catalogue', () => {
  it('lists the 20 projects in the approved order', () => {
    expect(projects.map((project) => project.slug)).toEqual([
      'kodetto-ai',
      'smartinventory',
      'jarvis',
      'nexusodonto',
      'zentra',
      'autotaller-manager',
      'pingpongpage',
      'hotel-rincon-del-carmen',
      'gestor-de-vuelos',
      'copiloto-360',
      'tictactoe',
      'luxtime',
      'analizador-de-cv',
      'hand-tracking',
      'liga-betplay',
      'agendabot',
      'cleanshop',
      'reserva-de-salas',
      'collection-manager',
      'practica-csharp',
    ]);
  });
  it('splits them into one lead, eight worlds and eleven minis', () => {
    expect(projectsByTier('lead')).toHaveLength(1);
    expect(projectsByTier('world')).toHaveLength(8);
    expect(projectsByTier('mini')).toHaveLength(11);
  });
  it('uses unique identifiers', () => {
    expect(new Set(projects.map((project) => project.id)).size).toBe(20);
  });
  it('provides both languages for every text', () => {
    for (const project of projects)
      for (const text of [
        project.name,
        project.what,
        project.fact,
        project.role,
        project.architecture,
        ...project.links.map((link) => link.label),
        ...project.shots.flatMap((shot) => [shot.alt, shot.label]),
      ])
        if (text) {
          expect(text.es.trim(), project.id).not.toBe('');
          expect(text.en.trim(), project.id).not.toBe('');
        }
  });
  it('links every project to its code except Kodetto', () => {
    for (const project of projects)
      expect(
        project.links.some((link) =>
          link.url.startsWith('https://github.com/'),
        ),
        project.id,
      ).toBe(project.id !== 'kodetto');
  });
  it('describes Kodetto with public facts only', () => {
    const kodetto = findProject('kodetto-ai');
    expect(kodetto?.role?.es).toBe('Desarrollador Full Stack y CTO');
    expect(kodetto?.fact).toBeNull();
    expect(kodetto?.links.map((link) => link.url)).toEqual([
      'https://kodetto.com',
    ]);
  });
  it('explains the architecture only where it was verified', () => {
    expect(
      projects.filter((project) => project.architecture).map((p) => p.id),
    ).toEqual(['kodetto', 'smart', 'nexus', 'zentra', 'auto', 'vuelos']);
  });
  it('offers the Zentra app as a file that exists', () => {
    const apk = findProject('zentra')?.links.find(({ url }) =>
      url.endsWith('.apk'),
    );
    expect(apk?.url).toMatch(/^\/descargas\//);
    expect(existsSync(`public${apk?.url}`)).toBe(true);
  });
});
