import { LAYERS } from './layers.data';
/** Proporción de cada capa. */
export const RATIO = 1.6;
export interface LayerCopy {
  name: string;
  lines: readonly string[];
}
const SANS = '"Pipe Grotesk", system-ui, sans-serif';
function sheet(compact: boolean) {
  const w = compact ? 520 : 1000;
  const h = w / RATIO;
  const scale = compact ? 2.4 : 2;
  const canvas = document.createElement('canvas');
  canvas.width = w * scale;
  canvas.height = h * scale;
  const g = canvas.getContext('2d');
  if (g) {
    g.scale(scale, scale);
    g.fillStyle = '#1d1a31';
    g.fillRect(0, 0, w, h);
    g.textBaseline = 'middle';
  }
  return { canvas, g, w, h };
}
// Un paso por línea; el último, lleno, es donde termina la capa.
function panel(copy: LayerCopy, tint: string, compact: boolean) {
  const { canvas, g, w, h } = sheet(compact);
  if (!g) return canvas;
  const pad = compact ? 26 : 52;
  const top = compact ? 74 : 130;
  const gap = compact ? 12 : 20;
  const row =
    (h - top - pad - gap * (copy.lines.length - 1)) / copy.lines.length;
  g.fillStyle = tint;
  g.font = `600 ${compact ? 30 : 46}px ${SANS}`;
  g.fillText(copy.name, pad, compact ? 42 : 74);
  copy.lines.forEach((line, i) => {
    const y = top + i * (row + gap);
    const last = i === copy.lines.length - 1;
    g.fillStyle = last ? tint : '#2b2745';
    g.beginPath();
    g.roundRect(pad, y, w - pad * 2, row, 10);
    g.fill();
    g.fillStyle = last ? '#0b0d10' : '#eff2f5';
    g.font = `500 ${compact ? 25 : 40}px ${SANS}`;
    g.fillText(line, pad + (compact ? 20 : 34), y + row / 2);
  });
  return canvas;
}
// Recorta la captura a la proporción de la capa, desde arriba.
function screen(img: HTMLImageElement, compact: boolean) {
  const { canvas, g, w, h } = sheet(compact);
  const sh = Math.min(img.naturalHeight, img.naturalWidth / RATIO);
  const sw = sh * RATIO;
  g?.drawImage(img, (img.naturalWidth - sw) / 2, 0, sw, sh, 0, 0, w, h);
  return canvas;
}
export function paintLayers(
  img: HTMLImageElement,
  compact: boolean,
  copy: readonly LayerCopy[],
): HTMLCanvasElement[] {
  return LAYERS.map((layer, i) =>
    i === 0 ? screen(img, compact) : panel(copy[i]!, layer.tint, compact),
  );
}
