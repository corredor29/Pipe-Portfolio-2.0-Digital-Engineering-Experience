export const routes = {
  home: '/',
  projects: '/proyectos',
  about: '/sobre-mi',
  contact: '/contacto',
  project: (slug: string) => `/proyectos/${encodeURIComponent(slug)}`,
} as const;
