import { describe, it, expect } from 'vitest';
import { existsSync, globSync, readFileSync } from 'node:fs';
import { basename } from 'node:path';
import { site } from '@/app/config/site.config';
import { projects } from '@/features/projects/data/projects.data';
import { shotUrl } from '@/features/projects/data/shots';
const privatePatterns = 'tests/private-patterns.local';
const shots = 'src/assets/projects/shots';
describe('Public content', () => {
  // La lista vive fuera del repositorio, que es público: aquí la revelaría.
  it.skipIf(!existsSync(privatePatterns))(
    'contains nothing internal to Kodetto',
    () => {
      const pattern = new RegExp(readFileSync(privatePatterns, 'utf8').trim());
      const files = globSync(
        '{src,public,docs,tests,scripts}/**/*.{ts,tsx,mjs,css,json,html,svg,md}',
      );
      expect(files.length).toBeGreaterThan(50);
      // Sin imprimir el contenido: solo qué archivo hay que revisar.
      expect(
        files.filter((file) => pattern.test(readFileSync(file, 'utf8'))),
      ).toEqual([]);
    },
  );
  it('ships only public Kodetto captures', () => {
    expect(
      globSync(`${shots}/kodetto*`)
        .map((file) => basename(file))
        .sort(),
    ).toEqual([
      'kodetto-academia.webp',
      'kodetto-capa.webp',
      'kodetto-web-movil.webp',
      'kodetto-web.webp',
    ]);
  });
  it('resolves every capture in the catalogue and ships no others', () => {
    const used = projects.flatMap((project) =>
      project.shots.map((shot) => shot.src),
    );
    for (const src of used)
      expect(existsSync(`${shots}/${src}.webp`), src).toBe(true);
    expect(
      globSync(`${shots}/*.webp`)
        .map((file) => basename(file, '.webp'))
        .sort(),
    ).toEqual([...used, 'kodetto-capa'].sort());
  });
  it('fails loudly on an unknown capture', () => {
    expect(shotUrl('kodetto-web')).toContain('kodetto-web');
    expect(() => shotUrl('missing')).toThrow('missing');
  });
  it('keeps the resume reachable', () => {
    expect(site.resume).toBe('/documents/HojaDeVida_FelipeCorredor.pdf');
    expect(existsSync(`public${site.resume}`)).toBe(true);
  });
});
