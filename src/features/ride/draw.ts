import body from './mascot/body.webp';
import leg0 from './mascot/leg0.webp';
import leg1 from './mascot/leg1.webp';
import leg2 from './mascot/leg2.webp';
import mark from './mascot/mark.webp';
import type { Point, RideId, Route } from './path';

/** Colores planos de cada tramo: fondo de entrada, de camino y de llegada. */
export const PALETTE: Record<
  RideId,
  { bg: [string, string, string]; rim: string; wall: string; shine: string }
> = {
  contact: {
    bg: ['#0e0b1d', '#1b1240', '#0e1318'],
    rim: '#8b55f0',
    wall: '#35226e',
    shine: '#4c36a3',
  },
  smart: {
    bg: ['#0e0b1d', '#21143f', '#0f1923'],
    rim: '#8b55f0',
    wall: '#35226e',
    shine: '#4c36a3',
  },
  nexus: {
    bg: ['#0c0c0c', '#08292b', '#04222d'],
    rim: '#2dd4bf',
    wall: '#11534f',
    shine: '#1a7069',
  },
  pingpong: {
    bg: ['#12101c', '#26160c', '#070b16'],
    rim: '#f97316',
    wall: '#6b3210',
    shine: '#8f4516',
  },
};
const BOLT = '#f4ecff';

type Ctx = CanvasRenderingContext2D;

export function mix(a: string, b: string, t: number): string {
  const n = (hex: string, at: number) =>
    parseInt(hex.slice(at, at + 2), 16) || 0;
  const k = Math.min(1, Math.max(0, t));
  return `rgb(${[1, 3, 5]
    .map((i) => Math.round(n(a, i) + (n(b, i) - n(a, i)) * k))
    .join(',')})`;
}

function line(c: Ctx, pts: readonly Point[], dy: number) {
  c.beginPath();
  pts.forEach((p, i) =>
    i ? c.lineTo(p.x, p.y + dy) : c.moveTo(p.x, p.y + dy),
  );
  c.stroke();
}
function oval(c: Ctx, p: Point, rx: number, ry: number, color: string) {
  c.fillStyle = color;
  c.beginPath();
  c.ellipse(p.x, p.y, rx, ry, 0, 0, 7);
  c.fill();
}

/** Tubería plana; se infla por donde va la bola. */
export function tube(c: Ctx, route: Route, bulge: Point | null) {
  const { pipe, points } = route;
  const color = PALETTE[route.id];
  const pts = points.slice(0, route.tube);
  c.lineJoin = 'round';
  c.lineCap = 'butt';
  const band = (width: number, stroke: string, dy = 0) => {
    c.lineWidth = width;
    c.strokeStyle = stroke;
    line(c, pts, dy);
  };
  band(pipe, color.rim);
  if (bulge) oval(c, bulge, pipe * 0.7, pipe * 0.7, color.rim);
  band(pipe * 0.84, color.wall);
  if (bulge) oval(c, bulge, pipe * 0.62, pipe * 0.62, color.wall);
  band(pipe * 0.13, color.shine, -pipe * 0.24);
}

/** Uniones con tornillos; tiemblan cuando el erizo acaba de pasar. */
export function flanges(c: Ctx, route: Route, dist: number) {
  const { points, lengths, pipe, h } = route;
  const gap = h * 0.5;
  const end = lengths[route.tube - 1]!;
  let i = 1;
  for (let at = gap * 0.6; at < end; at += gap) {
    while (lengths[i]! < at) i++;
    const a = points[i - 1]!;
    const b = points[i]!;
    const k = (at - lengths[i - 1]!) / (lengths[i]! - lengths[i - 1]! || 1);
    const past = (dist - at) / (pipe * 1.6);
    const shake =
      past > 0 && past < 1 ? Math.sin(past * 22) * 6 * (1 - past) : 0;
    c.save();
    c.translate(a.x + (b.x - a.x) * k + shake, a.y + (b.y - a.y) * k);
    c.rotate(Math.atan2(b.y - a.y, b.x - a.x));
    c.fillStyle = PALETTE[route.id].rim;
    c.beginPath();
    c.roundRect(-pipe * 0.1, -pipe * 0.6, pipe * 0.2, pipe * 1.2, 5);
    c.fill();
    c.fillStyle = BOLT;
    for (const y of [-0.44, 0, 0.44]) {
      c.beginPath();
      c.arc(0, y * pipe, pipe * 0.04, 0, 7);
      c.fill();
    }
    c.restore();
  }
}

export interface Hog {
  x: number;
  y: number;
  dir: 1 | -1;
  /** Inclinación, en radianes. */
  tilt: number;
  /** Paso de las patas, en radianes. */
  turn: number;
  running: boolean;
  sx: number;
  sy: number;
}

const load = (src: string) => Object.assign(new Image(), { src });
/** La mascota original de Kodetto, separada en cuerpo, patas y símbolo. */
const art = {
  body: load(body),
  legs: [load(leg0), load(leg1), load(leg2)],
  mark: load(mark),
};
// Medidas en el dibujo original: centro, suelo y sitio de cada pieza.
const CENTER = 240;
const FLOOR = 425;
const LEGS = [112, 206, 284] as const;
/** Del dibujo original a las unidades de la tubería. */
const K = 0.31;

function piece(c: Ctx, image: HTMLImageElement, x: number, y: number) {
  if (image.complete && image.naturalWidth)
    c.drawImage(image, x - CENTER, y - FLOOR);
}

export function hedgehog(c: Ctx, hog: Hog, size: number) {
  c.save();
  c.translate(hog.x, hog.y);
  c.scale(size, size);
  c.rotate(hog.tilt);
  // Se aplasta y se estira desde los pies.
  c.translate(0, 36);
  c.scale(hog.sx * hog.dir * K, hog.sy * K);
  const step = hog.running ? Math.sin(hog.turn) : 0;
  art.legs.forEach((leg, i) => {
    const s = i % 2 ? -step : step;
    piece(c, leg, LEGS[i]! + s * 20, 377 - Math.max(0, s) * 18);
  });
  const lag = hog.running ? Math.abs(Math.sin(hog.turn)) * 7 : 0;
  piece(c, art.body, 48, 100 - lag);
  c.restore();
}

/** El </> del logo: salta cuando hay venta. */
export function codeMark(c: Ctx, x: number, y: number, scale: number) {
  if (!art.mark.complete || !art.mark.naturalWidth) return;
  c.drawImage(art.mark, x, y - 30 * scale, 46 * scale, 30 * scale);
}

export function dust(c: Ctx, at: Point, k: number) {
  if (k <= 0 || k >= 1) return;
  c.globalAlpha = 1 - k;
  for (const d of [-1, 1])
    for (const n of [1, 2]) {
      const p = { x: at.x + d * (26 + k * 44 * n), y: at.y - k * 16 * n };
      const r = (10 * (1 - k)) / n + 2;
      oval(c, p, r, r, '#b7a8e6');
    }
  c.globalAlpha = 1;
}

export function laptop(c: Ctx, x: number, y: number, size: number, turn = 0) {
  c.save();
  c.translate(x, y);
  c.rotate(turn);
  c.scale(size, size);
  c.fillStyle = '#c9d3dd';
  c.beginPath();
  c.roundRect(-30, -46, 60, 40, 4);
  c.fill();
  c.fillStyle = '#ff4655';
  c.fillRect(-25, -41, 50, 30);
  c.fillStyle = '#fff';
  c.fillRect(-19, -34, 24, 5);
  c.fillStyle = '#c9d3dd';
  c.beginPath();
  c.roundRect(-38, -6, 76, 8, 3);
  c.fill();
  c.restore();
}

/** Mostrador y estantería con tantos portátiles como diga el C#. */
export function store(
  c: Ctx,
  route: Route,
  counter: Point,
  size: number,
  stock: number,
  light: string,
) {
  const { w, h, stop } = route;
  const floor = stop.y + 38 * size;
  c.fillStyle = '#1c2835';
  c.fillRect(0, floor, w, h);
  c.fillStyle = '#ff4655';
  c.fillRect(0, floor, w, 6);
  c.save();
  c.translate(counter.x, floor);
  c.scale(size, size);
  c.fillStyle = '#22303d';
  c.beginPath();
  c.roundRect(-118, -236, 236, 130, 10);
  c.fill();
  c.fillStyle = '#4a5d6e';
  c.fillRect(-106, -150, 212, 7);
  for (let i = 0; i < stock; i++) laptop(c, (i - 1) * 68, -152, 0.78);
  c.fillStyle = '#e9eef3';
  c.beginPath();
  c.roundRect(-84, -80, 168, 80, 8);
  c.fill();
  c.fillStyle = light;
  c.beginPath();
  c.roundRect(-64, -48, 128, 14, 7);
  c.fill();
  c.restore();
}
