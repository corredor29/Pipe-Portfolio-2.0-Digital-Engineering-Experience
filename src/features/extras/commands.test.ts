import { describe, expect, it } from 'vitest';
import { run } from './commands';

describe('terminal commands', () => {
  it('lists what it understands', () => {
    const { lines } = run('ayuda', 'es');
    for (const word of [
      'proyectos',
      'abrir',
      'stack',
      'cv',
      'contratar',
      'salir',
    ])
      expect(lines.join('\n')).toContain(word);
    expect(run('help', 'en').lines.join('\n')).toContain('projects');
  });

  it('lists the twenty projects, numbered, with Kodetto first', () => {
    const { lines } = run('proyectos', 'es');
    expect(lines).toHaveLength(20);
    expect(lines[0]).toMatch(/^ 1\. Kodetto\.Ai/);
  });

  it('opens a project by number or by name', () => {
    expect(run('abrir 2', 'es').go).toBe('/proyectos/smartinventory');
    expect(run('open nexusodonto', 'en').go).toBe('/proyectos/nexusodonto');
    expect(run('abrir 99', 'es').go).toBeUndefined();
    expect(run('abrir 99', 'es').lines[0]).toMatch(/No existe/);
  });

  it('downloads the resume and leads to the contact form', () => {
    expect(run('cv', 'es').download).toBe(
      '/documents/HojaDeVida_FelipeCorredor.pdf',
    );
    expect(run('contratar', 'es').go).toBe('/contacto');
    expect(run('hire', 'en').go).toBe('/contacto');
  });

  it('counts the projects behind each technology, C# and .NET on top', () => {
    const top = run('stack', 'es').lines.slice(0, 2);
    expect(top.some((line) => /^C#\s+█{8} 8$/.test(line))).toBe(true);
    expect(top.some((line) => /^\.NET\s+█{8} 8$/.test(line))).toBe(true);
  });

  it('clears, closes and admits what it does not know', () => {
    expect(run('clear', 'es').clear).toBe(true);
    expect(run('salir', 'es').close).toBe(true);
    expect(run('sudo rm -rf /', 'es').lines[0]).toMatch(/no encontrado: sudo/);
    expect(run('   ', 'es').lines).toEqual([]);
  });
});
