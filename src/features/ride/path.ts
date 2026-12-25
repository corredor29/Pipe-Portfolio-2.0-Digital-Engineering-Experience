export type RideId = 'smart' | 'nexus' | 'pingpong' | 'contact';
export interface Point {
  x: number;
  y: number;
}

/** Pantallas con la escena fija y pantalla en la que el erizo llega al final. */
export const ROUTES: Record<RideId, { screens: number; arrive: number }> = {
  smart: { screens: 4, arrive: 2.9 },
  nexus: { screens: 2.6, arrive: 3.2 },
  pingpong: { screens: 2.6, arrive: 3.2 },
  contact: { screens: 0.8, arrive: 0.9 },
};
const START = -0.6;
/** Tramos en los que la tubería acaba y el erizo se queda de pie. */
const lands = (id: RideId) => id === 'smart' || id === 'contact';

export interface Route {
  id: RideId;
  /** Ancho y alto de la escena, en píxeles. */
  w: number;
  h: number;
  /** Grosor de la tubería. */
  pipe: number;
  points: Point[];
  lengths: number[];
  length: number;
  /** Cuántos puntos se dibujan como tubo: en la tienda acaba antes del suelo. */
  tube: number;
  /** Donde termina el camino. */
  stop: Point;
}

const clamp = (v: number, min = 0, max = 1) => Math.min(max, Math.max(min, v));

/** Esquinas en fracciones de la escena: x de su ancho, y de su alto. */
function corners(id: RideId, tall: boolean): [number, number][] {
  const l = tall ? 0.13 : 0.14;
  const r = 1 - l;
  // El final: baja por el centro y el erizo sale junto al formulario.
  if (id === 'contact')
    return [
      [r, -1.2],
      [r, 0.4],
      [0.5, 0.4],
      [0.5, 1.6],
    ];
  if (id !== 'smart')
    return [
      [l, -1.2],
      [l, 0.55],
      [r, 0.55],
      [r, 1.65],
      [l, 1.65],
      [l, 3.6],
    ];
  const stop = tall ? 0.2 : 0.56;
  return [
    [r, -1.2],
    [r, 0.5],
    [l, 0.5],
    [l, 1.45],
    [r, 1.45],
    [r, 2.4],
    [stop, 2.4],
    [stop, 3.5],
  ];
}

export function routeFor(id: RideId, w: number, h: number): Route {
  const pipe = clamp(Math.min(w, h) * 0.11, 54, 108);
  const v = corners(id, w < h).map(([x, y]) => ({ x: x * w, y: y * h }));
  const points: Point[] = [v[0]!];
  // Cada codo es una curva corta entre los dos tramos rectos.
  for (let i = 1; i < v.length - 1; i++) {
    const corner = v[i]!;
    const toward = (to: Point) => {
      const d = Math.hypot(to.x - corner.x, to.y - corner.y);
      const k = Math.min(pipe * 0.9, d / 2) / d;
      return {
        x: corner.x + (to.x - corner.x) * k,
        y: corner.y + (to.y - corner.y) * k,
      };
    };
    const a = toward(v[i - 1]!);
    const b = toward(v[i + 1]!);
    for (let j = 0; j <= 12; j++) {
      const t = j / 12;
      const u = 1 - t;
      points.push({
        x: u * u * a.x + 2 * u * t * corner.x + t * t * b.x,
        y: u * u * a.y + 2 * u * t * corner.y + t * t * b.y,
      });
    }
  }
  const stop = v.at(-1)!;
  let tube = points.length + 1;
  if (lands(id)) {
    points.push({ x: stop.x, y: stop.y - h * 0.45 });
    tube = points.length;
  }
  points.push(stop);
  const lengths = [0];
  for (let i = 1; i < points.length; i++)
    lengths.push(
      lengths[i - 1]! +
        Math.hypot(
          points[i]!.x - points[i - 1]!.x,
          points[i]!.y - points[i - 1]!.y,
        ),
    );
  return {
    id,
    w,
    h,
    pipe,
    points,
    lengths,
    length: lengths.at(-1)!,
    tube: Math.min(tube, points.length),
    stop,
  };
}

export interface Spot extends Point {
  dir: 1 | -1;
  roll: boolean;
  dist: number;
  /** 0 en el camino, 1 en la tienda. */
  shop: number;
}

/** Sitio del erizo en cada punto del desplazamiento, medido en pantallas. */
export function spotAt(route: Route, s: number): Spot {
  const { id, points, lengths, length, stop } = route;
  const { arrive } = ROUTES[id];
  const t = clamp((s - START) / (arrive - START));
  const dist = t * length;
  let i = 1;
  while (i < points.length - 1 && lengths[i]! < dist) i++;
  const a = points[i - 1]!;
  const b = points[i]!;
  const k = clamp(
    (dist - lengths[i - 1]!) / (lengths[i]! - lengths[i - 1]! || 1),
  );
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const landed = lands(id) && t === 1;
  return {
    x: landed ? stop.x : a.x + dx * k,
    y: landed ? stop.y : a.y + dy * k,
    dir: !landed && dx < -Math.abs(dy) * 0.3 ? -1 : 1,
    roll: !landed && Math.abs(dy) > Math.abs(dx),
    dist,
    shop: id === 'smart' ? clamp((s - arrive + 0.5) / 0.5) : 0,
  };
}
