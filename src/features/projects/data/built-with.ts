import { projects } from './projects.data';

/** Proyectos que nombran esa tecnología, del más importante al menos. */
export const builtWith = (tech: string, limit = 3) =>
  projects
    .filter((project) => project.technologies.includes(tech))
    .slice(0, limit);
