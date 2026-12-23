import { projects } from '../src/features/projects/data/projects.data';
export const sitemapPaths = [
  '/',
  '/proyectos',
  '/sobre-mi',
  '/contacto',
  ...projects.map((project) => `/proyectos/${project.slug}`),
];
