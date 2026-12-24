import { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useMotionMode } from '@/shared/motion/MotionMode';
import { ROUTES, type RideId } from './path';
import type { Sale } from './RideCanvas';
import { Signs } from './Signs';
import { PingPong } from './PingPong';
import { Agenda } from './Agenda';
import { STOCK, Shop } from './Shop';
import './ride.css';

const RideCanvas = lazy(() => import('./RideCanvas'));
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
      ([entry]) => setNear(!!entry?.isIntersecting),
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
  // Lo que se juega al final de la tubería.
  const table =
    (id === 'nexus' && <Agenda />) ||
    (id === 'pingpong' && <PingPong still={still} />);
  if (still && id !== 'smart') return table || null;
  const shop = id === 'smart' && (
    <Shop
      on={still || open}
      still={still}
      stock={stock}
      setStock={setStock}
      sale={sale}
    />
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
          {id !== 'contact' && <Signs id={id} ref={signs} />}
          {shop}
        </div>
      </section>
      {table}
    </>
  );
}
