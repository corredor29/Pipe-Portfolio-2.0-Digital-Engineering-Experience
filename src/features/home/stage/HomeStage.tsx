import {
  Component,
  Suspense,
  lazy,
  useCallback,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { useTranslation } from 'react-i18next';
import { afterLoader } from '@/shared/lib/loader';
import { useMotionMode } from '@/shared/motion/MotionMode';
import { Demo, type DemoRun } from './Demo';
import { HeroFoot } from './HeroFoot';
import { HeroTitle } from './HeroTitle';
import { LAYERS } from './layers.data';
import { Portrait } from './Portrait';
import { StillStage } from './StillStage';
import {
  MOOD,
  PACE,
  STEPS,
  layerAt,
  layerBox,
  stageAt,
  type Stage,
} from './timeline';
import { loadImage, useLayers } from './useLayers';
import './stage.css';
const Scene = lazy(() => import('./Scene'));
class SceneBoundary extends Component<
  { onFail(): void; children: ReactNode },
  { failed: boolean }
> {
  override state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  override componentDidCatch() {
    this.props.onFail();
  }
  override render() {
    return this.state.failed ? null : this.props.children;
  }
}
// El 3D espera a que se abra la pantalla de carga y haya un momento libre:
// preparar la escena ocupa el equipo y cortaría la animación.
function useIdleAfterLoad(): boolean {
  const [idle, setIdle] = useState(false);
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout> | undefined;
    let request: number | undefined;
    const ready = () => {
      if ('requestIdleCallback' in window)
        request = window.requestIdleCallback(() => setIdle(true), {
          timeout: 1500,
        });
      else timer = setTimeout(() => setIdle(true), 200);
    };
    let cancel = () => {};
    const loaded = () => {
      cancel = afterLoader(ready);
    };
    if (document.readyState === 'complete') loaded();
    else window.addEventListener('load', loaded, { once: true });
    return () => {
      window.removeEventListener('load', loaded);
      cancel();
      clearTimeout(timer);
      if (request !== undefined) window.cancelIdleCallback(request);
    };
  }, []);
  return idle;
}
const go = (screens: number) =>
  window.scrollTo({
    top: (screens / PACE) * window.innerHeight,
    behavior: 'smooth',
  });
const show = (on: boolean) => ({ 'data-on': on, inert: !on });
const ORDER = Object.keys(MOOD) as Stage[];
function MovingStage({ onFail }: { onFail(): void }) {
  const { t } = useTranslation('stage');
  const scroll = useRef((window.scrollY / window.innerHeight) * PACE);
  const demo = useRef<DemoRun | null>(null);
  const portrait = useRef<HTMLImageElement>(null);
  const frame = useRef<HTMLDivElement>(null);
  const [stage, setStage] = useState(() => stageAt(scroll.current));
  const [person, setPerson] = useState<HTMLImageElement | null>(null);
  const [ready, setReady] = useState(false);
  const idle = useIdleAfterLoad();
  const screens = useLayers(idle);
  useEffect(() => {
    if (!idle || !portrait.current) return;
    let live = true;
    // La misma imagen que ya eligió el navegador: no se descarga otra.
    loadImage(portrait.current.currentSrc || portrait.current.src).then(
      (image) => {
        if (live) setPerson(image);
      },
      onFail,
    );
    return () => {
      live = false;
    };
  }, [idle, onFail]);
  useEffect(() => {
    const { dataset } = document.documentElement;
    let last = window.scrollY;
    const update = () => {
      const y = window.scrollY;
      scroll.current = (y / window.innerHeight) * PACE;
      if (Math.abs(y - last) > 4 || y === 0) {
        dataset.nav =
          scroll.current > STEPS.nav
            ? y > last
              ? 'hidden'
              : 'solid'
            : 'clear';
        last = y;
      }
      frame.current?.style.setProperty(
        '--layer',
        String(layerAt(scroll.current)),
      );
      setStage(stageAt(scroll.current));
    };
    const measure = () => {
      const el = frame.current;
      if (!el) return;
      const box = layerBox(el.clientWidth, el.clientHeight);
      el.dataset.stacked = String(box.stacked);
      el.style.setProperty('--copy-top', `${box.copyTop}px`);
      update();
    };
    measure();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', measure);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', measure);
      delete dataset.nav;
    };
  }, []);
  const markReady = useCallback(() => setReady(true), []);
  const follow = useCallback((run: DemoRun | null) => {
    demo.current = run;
  }, []);
  const current = /^l\d$/.test(stage) ? Number(stage[1]) : -1;
  const touring = stage === 'intro' || stage === 'open' || current >= 0;
  // Lo que ya pasó sale hacia arriba; lo que falta espera abajo.
  const copy = (at: Stage) => ({
    className: 'copy',
    'data-past': ORDER.indexOf(stage) > ORDER.indexOf(at),
    ...show(stage === at),
  });
  return (
    <div
      className="pf track"
      style={{ height: `${(STEPS.end / PACE) * 100}vh` }}
    >
      <div
        className="stage"
        ref={frame}
        data-stage={stage}
        data-ready={ready}
        style={{ backgroundColor: MOOD[stage][0] }}
      >
        <div className="disc" />
        <div className="behind" {...show(stage === 'hero')}>
          <HeroTitle />
        </div>
        <Portrait ref={portrait} hidden={ready || stage !== 'hero'} />
        <div className="canvas" role="img" aria-label={t('scene')}>
          {person && screens && (
            <SceneBoundary onFail={onFail}>
              <Suspense fallback={null}>
                <Scene
                  scroll={scroll}
                  demo={demo}
                  person={person}
                  screens={screens}
                  onPick={(i) => go(STEPS.layers[i]!)}
                  onReady={markReady}
                  onLost={onFail}
                />
              </Suspense>
            </SceneBoundary>
          )}
        </div>
        <div className="foot" {...show(stage === 'hero')}>
          <HeroFoot
            active={stage === 'hero'}
            onStart={(event) => {
              event.preventDefault();
              go(STEPS.intro);
            }}
          />
        </div>
        <div {...copy('intro')}>
          <h2>Kodetto.Ai</h2>
          <p>{t('introText')}</p>
        </div>
        <div {...copy('open')}>
          <h2>{t('openTitle')}</h2>
          <p>{t('openText')}</p>
          {stage === 'open' && <Demo onRun={follow} />}
        </div>
        {LAYERS.map(({ id }, i) => (
          <div key={id} {...copy(`l${i}` as Stage)}>
            <h2>{t(`layers.${id}.title`)}</h2>
            <p>{t(`layers.${id}.text`)}</p>
          </div>
        ))}
        <div className="tabs" {...show(current >= 0)}>
          <i aria-hidden="true" />
          {LAYERS.map(({ id }, i) => (
            <button
              type="button"
              key={id}
              aria-current={current === i ? 'step' : undefined}
              onClick={() => go(STEPS.layers[i]!)}
            >
              {t(`layers.${id}.name`)}
            </button>
          ))}
        </div>
        <a className="skip-tour" href="#proyectos" {...show(touring)}>
          {t('skipTour')}
        </a>
      </div>
    </div>
  );
}
export function HomeStage() {
  const { still, lock } = useMotionMode();
  return still ? <StillStage /> : <MovingStage onFail={lock} />;
}
