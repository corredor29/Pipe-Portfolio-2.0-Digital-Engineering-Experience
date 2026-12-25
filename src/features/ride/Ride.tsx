import { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useMotionMode } from '@/shared/motion/MotionMode';
import { ROUTES, type RideId } from './path';
import { STOCK } from './stock';
import './ride.css';

const RideCanvas = lazy(() => import('./RideCanvas'));
const Signs = lazy(() => import('./Signs').then((m) => ({ default: m.Signs })));
// Los juegos se descargan cuando el visitante se acerca, no al abrir la página.
const Shop = lazy(() => import('./Shop').then((m) => ({ default: m.Shop })));
const PingPong = lazy(() =>
  import('./PingPong').then((m) => ({ default: m.PingPong })),
);
const ApiLab = lazy(() =>
  import('./ApiLab').then((m) => ({ default: m.ApiLab })),
);
const Agenda = lazy(() =>
  import('./Agenda').then((m) => ({ default: m.Agenda })),
);

/** Tramo de tubería que lleva el erizo hasta el proyecto siguiente. */
export function Ride({ id }: { id: RideId }) {
  const { t } = useTranslation('worlds');
  const { still } = useMotionMode();
  const signs = useRef<HTMLDivElement>(null);
  const box = useRef<HTMLElement>(null);
  const scroll = useRef(-1);
  const [near, setNear] = useState(false);
  // Una vez cerca, el juego se queda montado y conserva su marcador.
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = box.current;
    if (!el || still) return;
    const { dataset } = document.documentElement;
    const update = () => {
      scroll.current = -el.getBoundingClientRect().top / window.innerHeight;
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
  const table = id !== 'contact' && (
    <div className={`ride-game game-${id}`}>
      {load && (
        <Suspense fallback={null}>
          {id === 'smart' ? (
            <Shop still={still} />
          ) : id === 'nexus' ? (
            <Agenda still={still} />
          ) : (
            <PingPong still={still} />
          )}
        </Suspense>
      )}
    </div>
  );
  // Tras la tienda, la misma regla de stock se puede atacar a mano.
  const lab = id === 'smart' && (
    <div className="api-lab-slot">
      {load && (
        <Suspense fallback={null}>
          <ApiLab />
        </Suspense>
      )}
    </div>
  );
  if (still)
    return table ? (
      <>
        {table}
        {lab}
      </>
    ) : null;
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
                  stock={STOCK}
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
        </div>
      </section>
      {table}
      {lab}
    </>
  );
}
