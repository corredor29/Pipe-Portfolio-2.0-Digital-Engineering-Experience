import * as THREE from 'three';

export type RideId = 'smart' | 'nexus' | 'pingpong';
type Point = [number, number, number];

/** Tramos rectos unidos por codos. */
function pipe(points: Point[], radius = 1.3) {
  const path = new THREE.CurvePath<THREE.Vector3>();
  const v = points.map((p) => new THREE.Vector3(...p));
  let from = v[0]!;
  for (let i = 1; i < v.length - 1; i++) {
    const corner = v[i]!;
    const cut = (to: THREE.Vector3) =>
      corner.clone().add(to.clone().sub(corner).setLength(radius));
    const a = cut(v[i - 1]!);
    const b = cut(v[i + 1]!);
    path.add(new THREE.LineCurve3(from, a));
    path.add(new THREE.QuadraticBezierCurve3(a, corner, b));
    from = b;
  }
  path.add(new THREE.LineCurve3(from, v.at(-1)!));
  path.arcLengthDivisions = 400;
  return path;
}

const LONG: Point[] = [
  [3, 18, 0],
  [3, 12.5, 0],
  [-4, 12.5, 0],
  [-4, 8, -3],
  [2.5, 8, -3],
  [2.5, 3.4, -3],
  [-2.4, 3.4, -3],
  [-2.4, 3.4, 0],
];
const SHORT: Point[] = [
  [-3, 13, 0],
  [-3, 4, 0],
  [2.6, 4, 0],
  [2.6, -12, 0],
];

interface Route {
  /** Por donde va el erizo. */
  way: THREE.CurvePath<THREE.Vector3>;
  /** Lo que se dibuja: en la tienda, el tubo acaba antes que el camino. */
  tube: THREE.CurvePath<THREE.Vector3>;
  /** Pantallas de desplazamiento con la escena fija. */
  screens: number;
  /** Pantalla en la que el erizo llega; después, se juega. */
  arrive: number;
  /** Fondo al entrar, a mitad de camino y al llegar. */
  mood: [string, string, string];
  color: string;
}

const short = pipe(SHORT);
export const ROUTES: Record<RideId, Route> = {
  smart: {
    way: pipe([...LONG, [-2.4, -5, 0]]),
    tube: pipe([...LONG, [-2.4, -2.4, 0]]),
    screens: 3.4,
    arrive: 2.3,
    mood: ['#0e0b1d', '#3b6a94', '#0f1923'],
    color: '#4878a3',
  },
  nexus: {
    way: short,
    tube: short,
    screens: 1,
    arrive: 1.5,
    mood: ['#0c0c0c', '#0f6b6d', '#04222d'],
    color: '#14b8a6',
  },
  pingpong: {
    way: short,
    tube: short,
    screens: 1,
    arrive: 1.5,
    mood: ['#fafafa', '#c2570c', '#070b16'],
    color: '#f97316',
  },
};

/** Donde espera el erizo y donde está el mostrador. */
export const STOP = new THREE.Vector3(-2.4, -5, 0);
export const COUNTER = 0.6;
const START = -0.6;

export interface Spot {
  pos: THREE.Vector3;
  dir: 1 | -1;
  roll: 0 | 1;
  dist: number;
  /** 0 en el camino, 1 en la tienda. */
  shop: number;
}

const tangent = new THREE.Vector3();
/** Sitio del erizo en cada punto del desplazamiento, medido en pantallas. */
export function spotAt(id: RideId, s: number, out: THREE.Vector3): Spot {
  const { way, arrive } = ROUTES[id];
  const t = THREE.MathUtils.clamp((s - START) / (arrive - START), 0, 1);
  way.getPointAt(t, out);
  way.getTangentAt(Math.min(t, 0.9999), tangent);
  const landed = id === 'smart' && t === 1;
  return {
    pos: out,
    dir: tangent.x < -0.3 ? -1 : 1,
    roll: !landed && Math.abs(tangent.x) < 0.75 ? 1 : 0,
    dist: t * way.getLength(),
    shop:
      id === 'smart'
        ? THREE.MathUtils.clamp((s - arrive + 0.5) / 0.5, 0, 1)
        : 0,
  };
}
