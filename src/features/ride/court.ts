/** Dibujo de la mesa vista desde arriba. */
import { EDGE, HALF, type Rally } from './rally';

export interface Spark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
}
export interface Scene {
  state: Rally;
  trail: { x: number; y: number }[];
  sparks: Spark[];
  /** Destello del último punto: color y cuánto le queda (1 a 0). */
  flash: { color: string; left: number };
  live: boolean;
}

export const BALL = '#f97316';
export const MINE = '#ff4655';
export const THEIRS = '#8b55f0';

export function court(
  c: CanvasRenderingContext2D,
  w: number,
  h: number,
  scene: Scene,
  hog: HTMLImageElement,
) {
  // La mesa deja sitio arriba para el erizo y abajo para tu mano.
  const top = h * 0.16;
  const tw = w * 0.86;
  const th = h * 0.76;
  const left = (w - tw) / 2;
  const px = (x: number) => left + x * tw;
  const py = (y: number) => top + y * th;
  c.clearRect(0, 0, w, h);
  const block = (
    x: number,
    y: number,
    bw: number,
    bh: number,
    fill: string,
    r = 8,
  ) => {
    c.fillStyle = fill;
    c.beginPath();
    c.roundRect(x, y, bw, bh, r);
    c.fill();
  };
  block(left - 6, top + 14, tw + 12, th + 6, 'rgba(0,0,0,.45)', 12);
  block(left - 6, top - 6, tw + 12, th + 12, '#f1f5f9', 12);
  block(left, top, tw, th, '#1d6fb8', 6);
  c.fillStyle = 'rgba(241,245,249,.7)';
  c.fillRect(w / 2 - 1.5, top, 3, th);
  // La red, con su sombra.
  c.fillStyle = 'rgba(0,0,0,.3)';
  c.fillRect(left - 12, py(0.5) + 4, tw + 24, 7);
  c.fillStyle = '#f1f5f9';
  c.fillRect(left - 14, py(0.5) - 4, tw + 28, 7);

  const { state, trail, sparks, flash, live } = scene;
  if (flash.left > 0) {
    c.globalAlpha = flash.left * 0.4;
    block(left, top, tw, th, flash.color, 6);
    c.globalAlpha = 1;
  }
  const size = Math.min(w * 0.24, h * 0.17);
  if (hog.complete && hog.naturalWidth) {
    const hh = size * (hog.naturalHeight / hog.naturalWidth);
    c.drawImage(hog, px(state.hog) - size / 2, top - hh * 0.82, size, hh);
  }
  const paddle = (x: number, y: number, color: string) => {
    const pw = HALF * 2 * tw;
    block(px(x) - pw / 2, py(y) - 2, pw, 14, 'rgba(0,0,0,.35)', 7);
    block(px(x) - pw / 2, py(y) - 7, pw, 14, color, 7);
  };
  paddle(state.hog, EDGE - 0.012, THEIRS);
  paddle(state.you, 1 - EDGE + 0.012, MINE);

  if (live) {
    const r = Math.max(7, tw * 0.026);
    const dot = (x: number, y: number, radius: number, alpha: number) => {
      c.globalAlpha = alpha;
      c.fillStyle = BALL;
      c.beginPath();
      c.arc(x, y, radius, 0, Math.PI * 2);
      c.fill();
      c.globalAlpha = 1;
    };
    trail.forEach((p, i) => {
      const k = (i + 1) / trail.length;
      dot(px(p.x), py(p.y), r * k, k * 0.35);
    });
    // Sube y baja entre raqueta y raqueta: la sombra marca dónde está.
    const lift = Math.abs(Math.sin(state.ball.y * Math.PI * 2)) * r * 1.8;
    c.fillStyle = 'rgba(0,0,0,.3)';
    c.beginPath();
    c.ellipse(px(state.ball.x), py(state.ball.y), r, r * 0.6, 0, 0, 7);
    c.fill();
    dot(px(state.ball.x), py(state.ball.y) - lift, r * (1 + lift / 90), 1);
  }
  for (const s of sparks) {
    c.globalAlpha = Math.max(0, s.life);
    block(px(s.x) - 3, py(s.y) - 3, 6, 6, BALL, 2);
    c.globalAlpha = 1;
  }
}
