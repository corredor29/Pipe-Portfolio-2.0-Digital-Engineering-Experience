import { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useMotionMode } from '@/shared/motion/MotionMode';
import type { Sale } from './RideScene';
import { STOCK, Shop } from './Shop';
import './ride.css';

const RideScene = lazy(() => import('./RideScene'));
/** Pantallas con la escena fija y pantalla en la que se abre la tienda. */
const SCREENS = { smart: 3.4, nexus: 1, pingpong: 1 };
const OPEN = 2.15;

/** Tramo de tubería que lleva el erizo hasta el proyecto siguiente. */
export function Ride({ id }: { id: keyof typeof SCREENS }) {
  const { t } = useTranslation('worlds');
  const { still, lock } = useMotionMode();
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
  if (still && id !== 'smart') return null;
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
    <section
      className={`ride ride-${id}`}
      ref={box}
      aria-label={id === 'smart' ? t('ride.label') : undefined}
      aria-hidden={id === 'smart' ? undefined : true}
      style={{ height: `${(SCREENS[id] + 1) * 100}vh` }}
    >
      <div className="ride-stage">
        <div className="ride-canvas" aria-hidden="true">
          {near && (
            <Suspense fallback={null}>
              <RideScene
                id={id}
                scroll={scroll}
                sale={sale}
                stock={stock}
                onLost={lock}
              />
            </Suspense>
          )}
        </div>
        {shop}
      </div>
    </section>
  );
}
