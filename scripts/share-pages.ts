import { projects } from '../src/features/projects/data/projects.data';
import home from '../src/i18n/locales/es/signature.json';

export interface SharePage {
  path: string;
  title: string;
  description: string;
  image: string;
}
const cover = '/share/portada.jpg';
/** Captura apaisada del proyecto; los que no tienen usan la portada. */
export const shareShot = (project: (typeof projects)[number]) =>
  project.shots.find((shot) => !shot.phone);
export const sharePages: readonly SharePage[] = [
  { path: '/', title: home.metaTitle, description: home.intro, image: cover },
  {
    path: '/proyectos',
    title: 'Proyectos',
    description: 'Proyectos reales de Felipe Corredor, con capturas y código.',
    image: cover,
  },
  {
    path: '/sobre-mi',
    title: 'Sobre mí',
    description: home.intro,
    image: cover,
  },
  {
    path: '/contacto',
    title: 'Contacto',
    description: 'Escríbele a Felipe Corredor, desarrollador full stack.',
    image: cover,
  },
  ...projects.map((project) => ({
    path: `/proyectos/${project.slug}`,
    title: project.name.es,
    description: project.seo.es.description,
    image: shareShot(project) ? `/share/${project.slug}.jpg` : cover,
  })),
];
const escape = (text: string) =>
  text
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
/**
 * LinkedIn y WhatsApp no ejecutan JavaScript: los datos tienen que venir en el
 * HTML. `main.tsx` retira estas etiquetas y React pone las suyas.
 */
export function withShare(html: string, page: SharePage, origin: string) {
  const title = escape(`${page.title} | Felipe Corredor`);
  const description = escape(page.description);
  const url = escape(new URL(page.path, origin).href);
  const image = escape(new URL(page.image, origin).href);
  const tags = [
    `<title data-share>${title}</title>`,
    `<link data-share rel="canonical" href="${url}" />`,
    ...[
      ['name', 'description', description],
      ['property', 'og:type', 'website'],
      ['property', 'og:locale', 'es_CO'],
      ['property', 'og:site_name', 'Felipe Corredor'],
      ['property', 'og:title', title],
      ['property', 'og:description', description],
      ['property', 'og:url', url],
      ['property', 'og:image', image],
      ['property', 'og:image:width', '1200'],
      ['property', 'og:image:height', '630'],
      ['name', 'twitter:card', 'summary_large_image'],
    ].map(
      ([key, name, content]) =>
        `<meta data-share ${key}="${name}" content="${content}" />`,
    ),
  ];
  return html.replace('</head>', () => `${tags.join('\n    ')}\n  </head>`);
}
