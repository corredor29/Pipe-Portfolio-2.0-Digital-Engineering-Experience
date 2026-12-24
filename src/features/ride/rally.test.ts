import { describe, expect, it } from 'vitest';
import { HALF, serve, step } from './rally';

const at = (ball: Partial<ReturnType<typeof serve>['ball']>) => {
  const state = serve('you', 0.5);
  Object.assign(state.ball, ball);
  return state;
};

describe('peloteo', () => {
  it('saca hacia quien recibe', () => {
    expect(serve('you', 0.5).ball.vy).toBeLessThan(0);
    expect(serve('hog', 0.5).ball.vy).toBeGreaterThan(0);
  });
  it('rebota en los bordes de la mesa', () => {
    const state = at({ x: 0.99, y: 0.5, vx: 0.5, vy: 0 });
    step(state, 0.05);
    expect(state.ball.vx).toBeLessThan(0);
    expect(state.ball.x).toBeLessThanOrEqual(1);
  });
  it('devuelve más rápido y con ángulo si golpeas con el borde', () => {
    const state = at({ x: 0.5 + HALF * 0.8, y: 0.91, vx: 0, vy: 0.8 });
    expect(step(state, 0.03)).toBe('hit');
    expect(state.ball.vy).toBeLessThan(-0.8);
    expect(state.ball.vx).toBeGreaterThan(0.3);
  });
  it('da el punto al rival cuando la pelota se pasa', () => {
    const state = at({ x: 0.05, y: 0.99, vx: 0, vy: 0.8 });
    expect(step(state, 0.05)).toBe('hog');
  });
  it('el erizo no puede moverse más rápido que su límite', () => {
    const state = at({ x: 0.95, y: 0.5, vx: 0, vy: -0.5 });
    step(state, 0.1);
    expect(state.hog - 0.5).toBeGreaterThan(0);
    expect(state.hog - 0.5).toBeLessThan(0.08);
  });
});

describe('dificultad', () => {
  // Alguien que no falla y alterna las dos esquinas de la raqueta.
  const rallyUntilPoint = (edge: number, aim: number) => {
    const state = serve('you', aim);
    let way = 1;
    let hits = 0;
    for (let i = 0; i < 6000; i++) {
      state.you = state.ball.x - way * edge * HALF;
      const event = step(state, 1 / 60);
      if (event === 'hit') {
        hits++;
        if (state.ball.vy < 0) way = -way;
      }
      if (event === 'you' || event === 'hog') return { event, hits };
    }
    return { event: null, hits };
  };
  it('al erizo se le gana en pocos golpes si cambias de ángulo', () => {
    for (const aim of [0.1, 0.35, 0.65, 0.9]) {
      const { event, hits } = rallyUntilPoint(0.8, aim);
      expect(event).toBe('you');
      expect(hits).toBeLessThan(16);
    }
  });
  it('pero devuelve los golpes al centro', () => {
    expect(rallyUntilPoint(0.05, 0.5).hits).toBeGreaterThan(8);
  });
});
