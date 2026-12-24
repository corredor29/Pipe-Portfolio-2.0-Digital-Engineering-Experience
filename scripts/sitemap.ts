import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { loadEnv } from 'vite';
const environment = loadEnv('production', process.cwd(), 'VITE_');
import { sitemapPaths } from './sitemap-paths';
import { sharePages, withShare } from './share-pages';
const url = new URL(
  environment.VITE_SITE_URL || 'https://portafoliopipecor.netlify.app',
);
if (!['http:', 'https:'].includes(url.protocol))
  throw new Error('VITE_SITE_URL must be an HTTP(S) URL');
await writeFile(
  'dist/sitemap.xml',
  `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${sitemapPaths.map((path) => `<url><loc>${new URL(path, url.origin).href}</loc></url>`).join('')}</urlset>`,
);
await writeFile(
  'dist/robots.txt',
  `User-agent: *\nAllow: /\nSitemap: ${url.origin}/sitemap.xml\n`,
);
// Un HTML por página, con su propia vista previa. Netlify sirve
// `proyectos/x.html` en `/proyectos/x`, sin redirigir.
const template = await readFile('dist/index.html', 'utf8');
await mkdir('dist/proyectos', { recursive: true });
await Promise.all(
  sharePages.map((page) =>
    writeFile(
      `dist${page.path === '/' ? '/index' : page.path}.html`,
      withShare(template, page, url.origin),
    ),
  ),
);
