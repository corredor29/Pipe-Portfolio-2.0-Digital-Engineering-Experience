import { TECH } from './tech.data';
const GRAVITY = 2600;
export const DT = 1 / 240;
const TOTAL = TECH.reduce((s, b) => s + b.scale ** 2, 0) * Math.PI;

// Círculos con Verlet: mover, separar los que se pisan y deducir la velocidad.
interface Body {
  k: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  /** Posición anterior y rebote pendiente. */
  px: number;
  py: number;
  bx: number;
  by: number;
  a: number;
  r: number;
}
interface World {
  W: number;
  H: number;
  held: { body: Body; x: number; y: number } | null;
  bodies: Body[];
  resize(W: number, H: number, drop: boolean): void;
  step(): number;
}
export function createWorld(): World {
  const w: World = {
    W: 0,
    H: 0,
    held: null,
    bodies: TECH.map((b) => ({
      k: b.scale,
      x: 0,
      y: 0,
      vx: 0,
      vy: 0,
      px: 0,
      py: 0,
      bx: 0,
      by: 0,
      a: 0,
      r: 0,
    })),
    resize: () => {},
    step: () => 0,
  };
  w.resize = (W, H, drop) => {
    const u = Math.sqrt((W * H * 0.66) / TOTAL);
    let y = -H;
    w.bodies.forEach((b, i) => {
      b.r = b.k * u;
      if (drop) {
        b.x = b.r + (W - b.r * 2) * ((i * 0.618) % 1);
        b.y = y;
        y -= b.r * 1.5;
      } else if (w.W) b.x *= W / w.W;
    });
    w.W = W;
    w.H = H;
  };
  w.step = () => {
    const { bodies, W, H, held } = w;
    for (const b of bodies) {
      b.px = b.x;
      b.py = b.y;
      if (held?.body === b) {
        b.x += (held.x - b.x) * 0.2;
        b.y += (held.y - b.y) * 0.2;
      } else {
        b.vy += GRAVITY * DT;
        b.x += b.vx * DT;
        b.y += b.vy * DT;
      }
      b.bx = 0;
      b.by = 0;
    }
    for (let n = 0; n < 5; n++) {
      for (let i = 0; i < bodies.length; i++) {
        const p = bodies[i]!;
        for (let j = i + 1; j < bodies.length; j++) {
          const q = bodies[j]!;
          const dx = q.x - p.x;
          const dy = q.y - p.y;
          const min = p.r + q.r + 1;
          const d2 = dx * dx + dy * dy;
          if (d2 >= min * min) continue;
          const d = Math.sqrt(d2) || 0.01;
          const nx = dx / d;
          const ny = dy / d;
          const mp = held?.body === p ? 0 : q.r * q.r;
          const mq = held?.body === q ? 0 : p.r * p.r;
          const f = (min - d) / (mp + mq);
          p.x -= nx * f * mp;
          p.y -= ny * f * mp;
          q.x += nx * f * mq;
          q.y += ny * f * mq;
          const hit = (q.vx - p.vx) * nx + (q.vy - p.vy) * ny;
          if (n === 0 && hit < -140) {
            const s = (-hit * 0.45) / (mp + mq);
            p.bx -= nx * s * mp;
            p.by -= ny * s * mp;
            q.bx += nx * s * mq;
            q.by += ny * s * mq;
          }
        }
        if (p.x < p.r) p.x = p.r;
        if (p.x > W - p.r) p.x = W - p.r;
        if (p.y > H - p.r) {
          if (n === 0 && p.vy > 140) p.by -= p.vy * 0.35;
          p.y = H - p.r;
        }
      }
    }
    let top = 0;
    for (const b of bodies) {
      b.vx = ((b.x - b.px) / DT) * 0.997 + b.bx;
      b.vy = ((b.y - b.py) / DT) * 0.999 + b.by;
      const v = Math.hypot(b.vx, b.vy);
      if (v > 2600) {
        b.vx *= 2600 / v;
        b.vy *= 2600 / v;
      }
      b.a += (b.vx / b.r - b.a * 3.5) * DT;
      if (v > top) top = v;
    }
    return top;
  };
  return w;
}
