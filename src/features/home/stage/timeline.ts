// Unidades: alturas de pantalla desplazadas.
export type Stage =
  'hero' | 'pass' | 'intro' | 'open' | 'l0' | 'l1' | 'l2' | 'l3' | 'fill';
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

// Fondo de página y color de las tuberías en cada momento.
export const MOOD: Record<Stage, readonly [string, string]> = {
  hero: ['#0e1318', '#0e1318'],
  pass: ['#3b6a94', '#5f93c2'],
  intro: ['#0e1318', '#2b3f52'],
  open: ['#0e1318', '#2b3f52'],
  l0: ['#4e27b3', '#6d3fe0'],
  l1: ['#2b5376', '#3b6a94'],
  l2: ['#0e1318', '#2b3f52'],
  l3: ['#3b6a94', '#5f93c2'],
  fill: ['#0e1318', '#0e1318'],
};

// Posición horizontal de la cabeza en la portada (0 a 1); la mide HeroTitle.
export const hero = { gap: 0.58 };
