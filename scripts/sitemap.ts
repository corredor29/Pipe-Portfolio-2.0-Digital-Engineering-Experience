import { writeFile } from 'node:fs/promises';
import { loadEnv } from 'vite';
const environment = loadEnv('production', process.cwd(), 'VITE_');
import { projects } from '../src/features/projects/data/legacy-projects.data';
const url = new URL(
  environment.VITE_SITE_URL || 'https://portafoliopipecor.netlify.app',
);
if (!['http:', 'https:'].includes(url.protocol))
  throw new Error('VITE_SITE_URL must be an HTTP(S) URL');
const paths = [
  '/',
  '/proyectos',
  '/sobre-mi',
  '/contacto',
  ...projects.map((project) => `/proyectos/${project.slug}`),
];
await writeFile(
  'dist/sitemap.xml',
  `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${paths.map((path) => `<url><loc>${new URL(path, url.origin).href}</loc></url>`).join('')}</urlset>`,
);
await writeFile(
  'dist/robots.txt',
  `User-agent: *\nAllow: /\nSitemap: ${url.origin}/sitemap.xml\n`,
);
