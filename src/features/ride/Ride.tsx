import { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useMotionMode } from '@/shared/motion/MotionMode';
import { ROUTES, type RideId } from './path';
import type { Sale } from './RideCanvas';
import { STOCK } from './stock';
import './ride.css';

const RideCanvas = lazy(() => import('./RideCanvas'));
const Signs = lazy(() => import('./Signs').then((m) => ({ default: m.Signs })));
// Los juegos se descargan cuando el visitante se acerca, no al abrir la página.
const Shop = lazy(() => import('./Shop').then((m) => ({ default: m.Shop })));
const PingPong = lazy(() =>
  import('./PingPong').then((m) => ({ default: m.PingPong })),
);
const Agenda = lazy(() =>
  import('./Agenda').then((m) => ({ default: m.Agenda })),
);
/** Pantalla en la que se abre la tienda. */
const OPEN = ROUTES.smart.arrive - 0.15;

/** Tramo de tubería que lleva el erizo hasta el proyecto siguiente. */
export function Ride({ id }: { id: RideId }) {
  const { t } = useTranslation('worlds');
  const { still } = useMotionMode();
  const signs = useRef<HTMLDivElement>(null);
  const box = useRef<HTMLElement>(null);
  const scroll = useRef(-1);
  const sale = useRef<Sale | null>(null);
  const [near, setNear] = useState(false);
  // Una vez cerca, el juego se queda montado y conserva su marcador.
  const [seen, setSeen] = useState(false);
  const [open, setOpen] = useState(false);
  const [stock, setStock] = useState(STOCK);
  useEffect(() => {
    const el = box.current;
    if (!el || still) return;
    const { dataset } = document.documentElement;
    const update = () => {
      scroll.current = -el.getBoundingClientRect().top / window.innerHeight;
      setOpen(scroll.current > OPEN);
    };
    // El lienzo solo existe cerca de la pantalla: nunca hay varios a la vez.
    const close = new IntersectionObserver(
      ([entry]) => {
        setNear(!!entry?.isIntersecting);
        if (entry?.isIntersecting) setSeen(true);
      },
      { rootMargin: '60% 0px' },
    );
    const under = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) dataset.world = id;
        else if (dataset.world === id) delete dataset.world;
      },
      { rootMargin: '0px 0px -95% 0px' },
    );
    update();
    close.observe(el);
    under.observe(el);
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      close.disconnect();
      under.disconnect();
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
      if (dataset.world === id) delete dataset.world;
    };
  }, [id, still]);
  const load = still || seen;
  // Lo que se juega al final de la tubería. Su sitio está reservado desde el
  // principio: al aparecer no empuja lo que viene después.
  const table = (id === 'nexus' || id === 'pingpong') && (
    <div className="ride-game">
      {load && (
        <Suspense fallback={null}>
          {id === 'nexus' ? <Agenda /> : <PingPong still={still} />}
        </Suspense>
      )}
    </div>
  );
  if (still && id !== 'smart') return table || null;
  const shop = load && id === 'smart' && (
    <Suspense fallback={null}>
      <Shop
        on={still || open}
        still={still}
        stock={stock}
        setStock={setStock}
        sale={sale}
      />
    </Suspense>
  );
  if (still)
    return (
      <section className="ride ride-still" aria-label={t('ride.label')}>
        {shop}
      </section>
    );
  return (
    <>
      <section
        className={`ride ride-${id}`}
        ref={box}
        aria-label={t(
          id === 'smart'
            ? 'ride.label'
            : id === 'contact'
              ? 'ride.end'
              : 'ride.about',
        )}
        style={{ height: `${(ROUTES[id].screens + 1) * 100}vh` }}
      >
        <div className="ride-stage">
          <div className="ride-canvas" aria-hidden="true">
            {near && (
              <Suspense fallback={null}>
                <RideCanvas
                  id={id}
                  scroll={scroll}
                  sale={sale}
                  stock={stock}
                  layer={signs}
                />
              </Suspense>
            )}
          </div>
          {id !== 'contact' && seen && (
            <Suspense fallback={null}>
              <Signs id={id} ref={signs} />
            </Suspense>
          )}
          {shop}
        </div>
      </section>
      {table}
    </>
  );
}
