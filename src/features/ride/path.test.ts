import { describe, expect, it } from 'vitest';
import { Vector3 } from 'three';
import { ROUTES, STOP, spotAt } from './path';

describe('ride', () => {
  it('drops the hedgehog on the shop floor and keeps it there', () => {
    const { arrive, screens } = ROUTES.smart;
    for (const s of [arrive, screens]) {
      const spot = spotAt('smart', s, new Vector3());
      expect(spot.pos.distanceTo(STOP)).toBeLessThan(0.01);
      expect(spot).toMatchObject({ roll: 0, dir: 1, shop: 1 });
    }
  });
  it('always moves forward while scrolling down', () => {
    for (const id of ['smart', 'nexus', 'pingpong'] as const) {
      let last = -1;
      for (let s = -0.5; s < ROUTES[id].arrive; s += 0.1) {
        const { dist } = spotAt(id, s, new Vector3());
        expect(dist).toBeGreaterThan(last);
        last = dist;
      }
    }
  });
});
