/** La mesa mide 1 por 1: el erizo arriba (y = 0) y tú abajo (y = 1). */
export interface Rally {
  ball: { x: number; y: number; vx: number; vy: number };
  you: number;
  hog: number;
}
export type Event = 'hit' | 'wall' | 'you' | 'hog' | null;

/** Medio ancho de una raqueta. */
export const HALF = 0.13;
/** Altura a la que golpea cada raqueta. */
export const EDGE = 0.07;
const HOG_SPEED = 0.5;
const TOP_SPEED = 1.7;

export function serve(server: 'you' | 'hog', aim = Math.random()): Rally {
  return {
    ball: {
      x: 0.5,
      y: 0.5,
      vx: (aim - 0.5) * 0.7,
      vy: server === 'you' ? -0.72 : 0.72,
    },
    you: 0.5,
    hog: 0.5,
  };
}

/** Avanza `dt` segundos y dice qué pasó: un golpe, un rebote o de quién es el punto. */
export function step(state: Rally, dt: number): Event {
  const { ball } = state;
  const reach = HOG_SPEED * dt;
  state.hog += Math.max(-reach, Math.min(reach, ball.x - state.hog));
  const before = ball.y;
  ball.x += ball.vx * dt;
  ball.y += ball.vy * dt;
  let event: Event = null;
  if (ball.x < 0 || ball.x > 1) {
    ball.x = ball.x < 0 ? -ball.x : 2 - ball.x;
    ball.vx = -ball.vx;
    event = 'wall';
  }
  const mine = before <= 1 - EDGE && ball.y > 1 - EDGE;
  const theirs = before >= EDGE && ball.y < EDGE;
  if (mine || theirs) {
    const off = (ball.x - (mine ? state.you : state.hog)) / HALF;
    if (Math.abs(off) <= 1.15) {
      ball.y = mine ? 1 - EDGE : EDGE;
      const speed = Math.min(Math.abs(ball.vy) * 1.07, TOP_SPEED);
      ball.vy = mine ? -speed : speed;
      // Dónde toca la raqueta decide el ángulo.
      ball.vx = off * 0.85;
      return 'hit';
    }
  }
  if (ball.y > 1) return 'hog';
  if (ball.y < 0) return 'you';
  return event;
}
