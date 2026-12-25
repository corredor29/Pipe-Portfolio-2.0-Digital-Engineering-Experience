import i18n from '@/i18n';
import { projects } from '@/features/projects';
import { resumePath } from '@/shared/config/resume';

export type Lang = 'es' | 'en';
export interface Result {
  lines: string[];
  /** Ruta a la que hay que ir. */
  go?: string;
  /** Archivo que hay que descargar. */
  download?: string;
  clear?: true;
  close?: true;
}

const HELP: Record<Lang, string[]> = {
  es: [
    'proyectos        lista los veinte proyectos',
    'abrir <n|nombre> abre un proyecto',
    'stack            tecnologías y cuántos proyectos las usan',
    'quien            quién es Felipe',
    'cv               descarga la hoja de vida',
    'contratar        abre el formulario de contacto',
    'limpiar          borra la pantalla',
    'salir            cierra la terminal',
  ],
  en: [
    'projects         lists the twenty projects',
    'open <n|name>    opens a project',
    'stack            technologies and how many projects use them',
    'whoami           who Felipe is',
    'resume           downloads the resume',
    'hire             opens the contact form',
    'clear            clears the screen',
    'exit             closes the terminal',
  ],
};

const said = (lang: Lang, es: string, en: string) => (lang === 'es' ? es : en);

function stack(): string[] {
  const count = new Map<string, number>();
  for (const { technologies } of projects)
    for (const tech of technologies)
      count.set(tech, (count.get(tech) ?? 0) + 1);
  const width = Math.max(...[...count.keys()].map((name) => name.length));
  return [...count]
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .map(([name, n]) => `${name.padEnd(width)} ${'█'.repeat(n)} ${n}`);
}

/** Lo que responde la terminal a una línea escrita. */
export function run(input: string, lang: Lang): Result {
  const [command = '', ...rest] = input.trim().toLowerCase().split(/\s+/);
  const arg = rest.join(' ');
  switch (command) {
    case '':
      return { lines: [] };
    case 'ayuda':
    case 'help':
    case '?':
      return { lines: HELP[lang] };
    case 'proyectos':
    case 'projects':
    case 'ls':
      return {
        lines: projects.map(
          (p, i) =>
            `${String(i + 1).padStart(2)}. ${p.name[lang]}  (${p.slug})`,
        ),
      };
    case 'abrir':
    case 'open': {
      const found =
        projects[Number(arg) - 1] ??
        projects.find(
          (p) => p.slug === arg || p.name[lang].toLowerCase() === arg,
        );
      return found
        ? {
            lines: [
              said(
                lang,
                `Abriendo ${found.name.es}…`,
                `Opening ${found.name.en}…`,
              ),
            ],
            go: `/proyectos/${found.slug}`,
            close: true,
          }
        : {
            lines: [
              said(
                lang,
                `No existe el proyecto "${arg}". Escribe proyectos para verlos.`,
                `There is no project "${arg}". Type projects to see them.`,
              ),
            ],
          };
    }
    case 'stack':
      return { lines: stack() };
    case 'quien':
    case 'whoami':
      return {
        lines: [`Felipe Corredor · ${i18n.t('stage:role', { lng: lang })}`],
      };
    case 'cv':
    case 'resume':
      return {
        lines: [
          said(lang, 'Descargando la hoja de vida…', 'Downloading the resume…'),
        ],
        download: resumePath,
      };
    case 'contratar':
    case 'hire':
    case 'contacto':
    case 'contact':
      return {
        lines: [
          said(lang, 'Abriendo el contacto…', 'Opening the contact form…'),
        ],
        go: '/contacto',
        close: true,
      };
    case 'limpiar':
    case 'clear':
    case 'cls':
      return { lines: [], clear: true };
    case 'salir':
    case 'exit':
    case 'q':
      return { lines: [], close: true };
    default:
      return {
        lines: [
          said(
            lang,
            `Comando no encontrado: ${command}. Escribe ayuda.`,
            `Command not found: ${command}. Type help.`,
          ),
        ],
      };
  }
}
