import { useEffect, useRef, type RefObject } from 'react';
import {
  PALETTE,
  codeMark,
  dust,
  flanges,
  hedgehog,
  laptop,
  mix,
  store,
  tube,
  type Hog,
} from './draw';
import { ROUTES, routeFor, spotAt, type RideId, type Route } from './path';

export interface Sale {
  start: number;
  ok: boolean;
}
interface Props {
  id: RideId;
  /** Pantallas bajadas desde que la escena toca el borde de arriba. */
  scroll: RefObject<number>;
  sale: RefObject<Sale | null>;
  stock: number;
  /** Capa de letreros: se mueve con la misma cámara. */
  layer: RefObject<HTMLDivElement | null>;
}
const clamp = (v: number, min = 0, max = 1) => Math.min(max, Math.max(min, v));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const smooth = (t: number) => t * t * (3 - 2 * t);
const pop = (t: number) => 1 + 2.7 * (t - 1) ** 3 + 1.7 * (t - 1) ** 2;

export default function RideCanvas({ id, scroll, sale, stock, layer }: Props) {
  const ref = useRef<HTMLCanvasElement>(null);
  const left = useRef(stock);
  useEffect(() => {
    left.current = stock;
  }, [stock]);
  useEffect(() => {
    const canvas = ref.current;
    const c = canvas?.getContext('2d');
    if (!canvas || !c) return;
    let route: Route | null = null;
    let eased: number | null = null;
    let last = performance.now();
    let travelled = 0;
    let rolling = false;
    let changedAt = -1e6;
    let shopSize = 1;
    let frame = 0;

    const paint = (now: number) => {
      frame = requestAnimationFrame(paint);
      const dt = Math.min((now - last) / 1000, 0.05) || 0.016;
      last = now;
      const { clientWidth: w, clientHeight: h } = canvas;
      if (!w || !h) return;
      if (!route || route.w !== w || route.h !== h) {
        route = routeFor(id, w, h);
        const dpr = Math.min(window.devicePixelRatio || 1, 1.6);
        canvas.width = Math.round(w * dpr);
        canvas.height = Math.round(h * dpr);
        c.setTransform(dpr, 0, 0, dpr, 0, 0);
        shopSize = clamp(Math.min(w / 1100, h / 800), 0.55, 1.35);
        if (w < h) shopSize = clamp(w / 480, 0.55, 1);
        layer.current?.style.setProperty('--h', `${h}px`);
      }
      const s: number =
        eased === null
          ? scroll.current
          : eased + (scroll.current - eased) * (1 - Math.exp(-7 * dt));
      eased = s;
      const spot = spotAt(route, s);
      const tall = w < h;
      const { arrive } = ROUTES[id];
      const size = route.pipe / 112;
      const counter = { x: w * (tall ? 0.72 : 0.8), y: route.stop.y };

      // La cámara sigue al erizo y se queda quieta al llegar a la tienda.
      const rest = route.stop.y + 38 * shopSize - h * (tall ? 0.36 : 0.7);
      // Al final la cámara se frena para dejar el suelo abajo.
      const camera =
        id === 'contact'
          ? Math.min(spot.y - h * 0.5, route.stop.y - h * 0.82)
          : lerp(spot.y - h * 0.5, rest, smooth(spot.shop));

      const speed = (spot.dist - travelled) / dt;
      travelled = spot.dist;
      if (spot.roll !== rolling) {
        rolling = spot.roll;
        changedAt = now;
      }
      // Rebote al enrollarse y al estirarse.
      const since = (now - changedAt) / 1000;
      const spring = Math.exp(-6 * since) * Math.cos(16 * since) * 0.32;
      // En la tienda se acerca y crece, con los pies en el suelo.
      const grown = lerp(size, shopSize * 1.6, smooth(spot.shop));
      const ground = (38 * shopSize - 36 * grown) * smooth(spot.shop);
      const hog: Hog = {
        x: spot.x,
        y: spot.y + ground + (spot.roll ? 0 : Math.sin(now / 320) * 2),
        dir: spot.dir,
        // Al bajar se inclina y patalea.
        tilt: spot.roll ? 0.28 + Math.sin(now / 110) * 0.08 : 0,
        running: Math.abs(speed) > 25,
        turn: spot.roll ? now / 60 : spot.dist / 13,
        sx: 1 + spring,
        sy: 1 - spring,
      };
      if (spot.roll) {
        const stretch = clamp(Math.abs(speed) / 6000, 0, 0.25);
        hog.sx -= stretch * 0.6;
        hog.sy += stretch;
      }

      let light = '#5b6b7a';
      let mark = 0;
      let box: { x: number; y: number; turn: number; size: number } | null =
        null;
      const deal = sale.current;
      if (deal && spot.shop === 1) {
        const t = (now - deal.start) / 1000;
        const go = clamp(t / 0.55);
        const back = clamp((t - (deal.ok ? 1.5 : 0.85)) / 0.6);
        const near = counter.x - 84 * shopSize - 62 * grown;
        hog.x = lerp(lerp(route.stop.x, near, smooth(go)), route.stop.x, back);
        const returning = back > 0 && back < 1;
        hog.running = go < 1 || returning;
        hog.turn = t * 26;
        hog.dir = returning ? -1 : 1;
        if (t > 0.55) light = deal.ok ? '#00ece0' : '#ff4655';
        if (deal.ok && t > 0.6 && t < 1.4) {
          hog.y -= Math.abs(Math.sin((t - 0.6) * 7.8)) * 34 * size;
          mark = pop(clamp((t - 0.6) / 0.35));
        }
        if (!deal.ok && t > 0.55 && back < 1) {
          hog.tilt = -(t - 0.55) * 12 * (1 - back);
          hog.y -= Math.abs(Math.sin((t - 0.55) * 6)) * 60 * size * (1 - back);
          if (t < 0.7) {
            hog.sx = 0.7;
            hog.sy = 1.3;
          }
        }
        const f = clamp((t - 0.6) / 1.3);
        if (deal.ok && f > 0 && f < 1)
          box = {
            x: lerp(counter.x, w + 60, f),
            y: route.stop.y - 100 * shopSize - Math.sin(f * Math.PI) * 130 * f,
            turn: f * 7,
            size: shopSize * (1 - 0.35 * f),
          };
        if (t > 2.4) sale.current = null;
      }

      const { bg } = PALETTE[id];
      const half = arrive * 0.45;
      c.fillStyle =
        s < half
          ? mix(bg[0], bg[1], s / half)
          : mix(bg[1], bg[2], (s - half) / (arrive - half - 0.3));
      c.fillRect(0, 0, w, h);
      // Tubos del fondo, planos y más lentos, para dar profundidad.
      c.fillStyle = 'rgba(0,0,0,0.16)';
      for (let i = 0; i < 6; i++)
        c.fillRect(
          ((i * 0.19 + 0.04) % 1) * w,
          -20 - camera * 0.04 * (i % 3),
          route.pipe * 0.45,
          h + 200,
        );

      c.save();
      c.translate(0, -camera);
      const inside = spot.roll && spot.dist <= route.lengths[route.tube - 1]!;
      tube(c, route, inside ? spot : null);
      if (id === 'smart')
        store(c, route, counter, shopSize, left.current, light);
      if (id === 'contact') {
        c.fillStyle = PALETTE.contact.rim;
        c.fillRect(0, route.stop.y + 36 * size, w, 6);
      }
      hedgehog(c, hog, grown);
      flanges(c, route, spot.dist);
      if (!spot.roll && id === 'smart' && spot.shop === 1)
        dust(
          c,
          { x: route.stop.x, y: route.stop.y + 34 * shopSize },
          since / 0.4,
        );
      // Llegó: saluda con su </>.
      if (id === 'contact' && s >= arrive - 0.05) mark = 1;
      if (mark > 0)
        codeMark(c, hog.x + 30 * grown, hog.y - 62 * grown, mark * grown);
      if (box) laptop(c, box.x, box.y, box.size, box.turn);
      c.restore();

      const signs = layer.current;
      if (!signs) return;
      signs.style.transform = `translate3d(0, ${-camera}px, 0)`;
      for (const sign of signs.children as HTMLCollectionOf<HTMLElement>) {
        const y = Number(sign.dataset.y) * h;
        sign.dataset.in = String(Math.abs(y - camera - h / 2) < h * 0.56);
      }
    };
    frame = requestAnimationFrame(paint);
    return () => cancelAnimationFrame(frame);
  }, [id, scroll, sale, layer]);
  return <canvas ref={ref} />;
}
