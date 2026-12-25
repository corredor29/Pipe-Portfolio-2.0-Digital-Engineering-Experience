import type { Project } from '../types/project.types';
import { projects } from './projects.data';

/**
 * Día en que se creó cada repositorio en GitHub (dato de GitHub, consultado en
 * diciembre de 2026). No es el día en que empezó el proyecto. Kodetto.Ai no
 * tiene repositorio público y por eso no lleva fecha.
 */
export const CREATED: Readonly<Record<string, string>> = {
  coleccion: '2025-07-28',
  salas: '2025-09-04',
  luxtime: '2025-09-09',
  hotel: '2025-10-04',
  bot: '2026-02-04',
  liga: '2026-03-24',
  vuelos: '2026-04-23',
  hand: '2026-05-01',
  cleanshop: '2026-05-06',
  tictactoe: '2026-05-20',
  auto: '2026-05-26',
  copiloto: '2026-06-19',
  cv: '2026-06-25',
  smart: '2026-07-01',
  jarvis: '2026-07-25',
  nexus: '2026-08-22',
  pingpong: '2026-09-04',
  zentra: '2026-12-23',
};

export interface Step {
  date: string;
  project: Project;
}

/** Los proyectos con fecha, del primero al último, agrupados por año. */
export function timeline(): { year: string; steps: Step[] }[] {
  const steps = projects
    .flatMap((project) => {
      const date = CREATED[project.id];
      return date ? [{ date, project }] : [];
    })
    .sort((a, b) => a.date.localeCompare(b.date));
  const years = new Map<string, Step[]>();
  for (const step of steps) {
    const year = step.date.slice(0, 4);
    years.set(year, [...(years.get(year) ?? []), step]);
  }
  return [...years].map(([year, list]) => ({ year, steps: list }));
}
