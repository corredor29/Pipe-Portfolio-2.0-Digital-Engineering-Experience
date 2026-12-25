import { projects } from '@/features/projects';

export type Lang = 'es' | 'en';
type Line = Record<Lang, string>;

const PLACES =
  '.track, .world, .ride-game, .ride, .minis, .api-lab, .contact-section';

/**
 * Dónde está el visitante, según lo que hay en el centro de la pantalla.
 * Devuelve null donde el erizo ya sale en escena: portada, tubería y contacto.
 */
export function spotOf(
  under: Element | null,
  scrollY: number,
  screen: number,
): string | null {
  const place = under?.closest(PLACES);
  if (!place) return null;
  const { classList } = place;
  if (classList.contains('track'))
    return scrollY > screen * 0.8 ? 'kodetto' : null;
  if (classList.contains('world')) return `world:${place.id}`;
  if (classList.contains('api-lab')) return 'lab';
  if (classList.contains('ride-game'))
    return `game:${[...classList].find((c) => c.startsWith('game-'))?.slice(5)}`;
  if (classList.contains('minis')) return 'minis';
  return null;
}

const LINES: Record<string, Line> = {
  kodetto: {
    es: 'Soy la mascota de Kodetto. Sigue bajando y te muestro sus capas.',
    en: "I'm the Kodetto mascot. Keep scrolling and I'll show you its layers.",
  },
  'world:smart': {
    es: 'SmartInventory. Más abajo te toca atender mi tienda.',
    en: 'SmartInventory. Further down you get to run my shop.',
  },
  'world:nexus': {
    es: 'NexusOdonto. Más abajo llenas la agenda del consultorio.',
    en: "NexusOdonto. Further down you fill the clinic's schedule.",
  },
  'world:pingpong': {
    es: 'PingPongPage. Más abajo jugamos un set, tú contra mí.',
    en: 'PingPongPage. Further down we play a set, you against me.',
  },
  'game:smart': {
    es: 'Vende rápido. Si no queda stock, el C# dice que no.',
    en: 'Sell fast. With no stock left, the C# says no.',
  },
  'game:nexus': {
    es: 'Elige una hora. El C# decide qué odontólogo atiende.',
    en: 'Pick a time. The C# decides which dentist takes it.',
  },
  'game:pingpong': {
    es: 'Mueve la raqueta. No pienso dejarte ganar.',
    en: "Move the paddle. I'm not letting you win.",
  },
  minis: {
    es: 'Aquí hay más proyectos, en pequeño. Toca uno.',
    en: 'More projects here, in small. Tap one.',
  },
  lab: {
    es: 'Mándale pedidos raros a la API. A ver si la rompes.',
    en: 'Send the API odd requests. See if you can break it.',
  },
};

export function lineFor(spot: string, lang: Lang): string {
  const line = LINES[spot];
  if (line) return line[lang];
  const project = projects.find((p) => `world:${p.id}` === spot);
  const name = project?.name[lang] ?? '';
  return lang === 'es'
    ? `${name}: otro proyecto de Pipe.`
    : `${name}: another project by Pipe.`;
}

export const WON: Record<
  'some' | 'all' | 'write' | 'draft' | 'hide' | 'talk',
  Line
> = {
  some: { es: 'Retos superados', en: 'Challenges beaten' },
  all: {
    es: '¡Superaste los tres retos! A Pipe le gustaría saber de ti.',
    en: 'You beat all three challenges! Pipe would love to hear from you.',
  },
  write: { es: 'Escribirle', en: 'Write to him' },
  draft: {
    es: 'Hola, Felipe. Superé los tres retos de tu portafolio y quiero hablar contigo.',
    en: 'Hi Felipe. I beat the three challenges in your portfolio and would like to talk.',
  },
  hide: { es: 'Ocultar al erizo', en: 'Hide the hedgehog' },
  talk: { es: 'Qué dice el erizo', en: 'What the hedgehog says' },
};
