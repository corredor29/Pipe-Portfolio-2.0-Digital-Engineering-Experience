import { useEffect, useRef, type RefObject } from 'react';
import {
  PALETTE,
  codeMark,
  dust,
  flanges,
  hedgehog,
  mix,
  store,
  tube,
  type Hog,
} from './draw';
import { ROUTES, routeFor, spotAt, type RideId, type Route } from './path';

interface Props {
  id: RideId;
  /** Pantallas bajadas desde que la escena toca el borde de arriba. */
  scroll: RefObject<number>;
  stock: number;
  /** Capa de letreros: se mueve con la misma cámara. */
  layer: RefObject<HTMLDivElement | null>;
}
const clamp = (v: number, min = 0, max = 1) => Math.min(max, Math.max(min, v));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const smooth = (t: number) => t * t * (3 - 2 * t);

export default function RideCanvas({ id, scroll, stock, layer }: Props) {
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

      const light = '#5b6b7a';
      let mark = 0;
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
  }, [id, scroll, layer]);
  return <canvas ref={ref} />;
}
