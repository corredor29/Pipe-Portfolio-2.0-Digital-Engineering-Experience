import { describe, expect, it } from 'vitest';
import { ROUTES, routeFor, spotAt } from './path';

const SIZES = [
  [1440, 900],
  [390, 844],
] as const;
const IDS = ['smart', 'nexus', 'pingpong'] as const;

describe('ride', () => {
  it('drops the hedgehog on the shop floor and keeps it there', () => {
    for (const [w, h] of SIZES) {
      const route = routeFor('smart', w, h);
      const { arrive, screens } = ROUTES.smart;
      for (const s of [arrive, screens]) {
        const spot = spotAt(route, s);
        expect(spot).toMatchObject({ roll: false, dir: 1, shop: 1 });
        expect(spot.x).toBeCloseTo(route.stop.x);
        expect(spot.y).toBeCloseTo(route.stop.y);
      }
    }
  });
  it('always moves forward while scrolling down', () => {
    for (const id of IDS) {
      const route = routeFor(id, 1440, 900);
      let last = -1;
      for (let s = -0.5; s < ROUTES[id].arrive; s += 0.1) {
        const { dist } = spotAt(route, s);
        expect(dist).toBeGreaterThan(last);
        last = dist;
      }
    }
  });
  it('curls up going down and runs on the flat', () => {
    const route = routeFor('nexus', 1440, 900);
    const spots = Array.from({ length: 200 }, (_, i) =>
      spotAt(route, -0.6 + i * 0.0105),
    );
    expect(spots.some((spot) => spot.roll)).toBe(true);
    expect(spots.some((spot) => !spot.roll)).toBe(true);
  });
});

describe('tramo final', () => {
  it('saca al erizo de la tubería y lo deja de pie antes del formulario', () => {
    for (const [w, h] of [
      [1440, 900],
      [390, 844],
    ] as const) {
      const route = routeFor('contact', w, h);
      const end = spotAt(route, ROUTES.contact.arrive);
      expect(end).toMatchObject({ x: route.stop.x, y: route.stop.y });
      expect(end.roll).toBe(false);
      expect(route.tube).toBeLessThan(route.points.length);
    }
  });
});
