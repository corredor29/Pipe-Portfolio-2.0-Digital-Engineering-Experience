import { MathUtils } from 'three';

const ss = (from: number, to: number, x: number) =>
  MathUtils.smoothstep(x, from, to);

/**
 * El erizo deja el hombro y se mete de cabeza en un tubo. Todo depende de lo
 * bajado, así que al subir regresa a su sitio.
 */
export function jumpAt(s: number) {
  const t = MathUtils.clamp((s - 0.04) / 0.66, 0, 1);
  return {
    /** Avance del salto, de 0 (hombro) a 1 (dentro del tubo). */
    t,
    lift: t > 0 && t < 1 ? Math.sin(Math.PI * t) : 0,
    spin: t > 0 ? -2.9 * t * t : 0,
    /** Cuánto asoma el tubo, de 0 a 1. */
    pipe: ss(0.04, 0.22, s) * (1 - ss(0.78, 1.05, s)),
    gone: t >= 1,
  };
}
