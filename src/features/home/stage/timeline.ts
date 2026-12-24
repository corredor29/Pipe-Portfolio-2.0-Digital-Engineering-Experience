// Unidades: alturas de pantalla desplazadas.
export type Stage =
  'hero' | 'pass' | 'intro' | 'open' | 'l0' | 'l1' | 'l2' | 'l3' | 'fill';
/** Cuánto avanza la animación por cada pantalla que se baja. */
export const PACE = 1.6;
export const STEPS = {
  intro: 1.6,
  open: 2.9,
  layers: [4.15, 5.15, 6.15, 7.05],
  nav: 7.5,
  end: 9.3,
};

export function stageAt(s: number): Stage {
  if (s < 0.4) return 'hero';
  if (s < 1.2) return 'pass';
  if (s < 2.05) return 'intro';
  if (s < 3.55) return 'open';
  if (s < 4.65) return 'l0';
  if (s < 5.65) return 'l1';
  if (s < 6.65) return 'l2';
  if (s < 7.4) return 'l3';
  return 'fill';
}

/** Posición en el recorrido de las capas: 0 es la primera y 3 la última. */
export function layerAt(s: number): number {
  const { layers } = STEPS;
  const next = layers.findIndex((step) => s < step);
  if (next < 0) return layers.length - 1;
  if (next === 0) return 0;
  const from = layers[next - 1]!;
  return next - 1 + (s - from) / (layers[next]! - from);
}

/**
 * Sitio de las capas y del texto, en píxeles. La escena y el HTML usan esta
 * misma medida, para que el texto nunca quede encima de una capa.
 */
export function layerBox(width: number, height: number) {
  const stacked = width / height < 1.2;
  const top = height < 700 ? 80 : 96;
  const size = Math.min(width * 0.55, height * 0.52 - top);
  return { stacked, top, height: size, copyTop: top + size + 28 };
}

// Fondo de página y color de las tuberías en cada momento.
export const MOOD: Record<Stage, readonly [string, string]> = {
  hero: ['#0e1318', '#0e1318'],
  pass: ['#3b6a94', '#4878a3'],
  intro: ['#0e1318', '#1c2833'],
  open: ['#0e1318', '#1c2833'],
  l0: ['#4e27b3', '#5b31c8'],
  l1: ['#2b5376', '#34618a'],
  l2: ['#0e1318', '#1c2833'],
  l3: ['#3b6a94', '#4878a3'],
  fill: ['#0e1318', '#0e1318'],
};

// Posición horizontal de la cabeza en la portada (0 a 1); la mide HeroTitle.
export const hero = { gap: 0.58 };
