import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { useTranslation } from 'react-i18next';
import { LAYERS } from './layers.data';
/** Recorrido de una solicitud por las capas; la escena lo sigue. */
export interface DemoRun {
  start: number;
  step: number;
  stop: number;
  bad: boolean;
}
interface DemoProps {
  onRun?: (run: DemoRun | null) => void;
  step?: number;
}
type Case = 'first' | 'again' | 'expired';
const STOP: Record<Case, number> = { first: 3, again: 2, expired: 2 };
export function Demo(props: DemoProps) {
  const { i18n } = useTranslation('stage');
  // Al cambiar de idioma empieza de cero: no quedan frases a medias en el otro.
  return <Simulation key={i18n.resolvedLanguage} {...props} />;
}
function Simulation({ onRun, step = 750 }: DemoProps) {
  const { t } = useTranslation('stage');
  const [run, setRun] = useState<Case | null>(null);
  const [shown, setShown] = useState(0);
  const [accepted, setAccepted] = useState(false);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const report = useRef(onRun);
  useEffect(() => {
    report.current = onRun;
  }, [onRun]);
  useEffect(() => {
    const pending = timers;
    return () => {
      pending.current.forEach(clearTimeout);
      report.current?.(null);
    };
  }, []);
  const start = (next: Case) => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
    const stop = STOP[next];
    setRun(next);
    setShown(1);
    onRun?.({ start: performance.now(), step, stop, bad: next === 'expired' });
    for (let i = 1; i <= stop + 1; i++)
      timers.current.push(setTimeout(() => setShown(i + 1), i * step));
    timers.current.push(
      setTimeout(() => report.current?.(null), (stop + 3) * step),
    );
    if (next === 'first') setAccepted(true);
  };
  const log = run
    ? (t(`demo.runs.${run}.log`, { returnObjects: true }) as string[])
    : [];
  const busy = run !== null && shown <= log.length;
  const attempt = (next: Case) => () => {
    if (!busy) start(next);
  };
  return (
    <div className="demo">
      <div className="actions">
        <button
          type="button"
          className="go"
          aria-disabled={busy || undefined}
          onClick={attempt(accepted ? 'again' : 'first')}
        >
          {t(accepted ? 'demo.again' : 'demo.accept')}
        </button>
        <button
          type="button"
          className="go"
          aria-disabled={busy || undefined}
          onClick={attempt('expired')}
        >
          {t('demo.expired')}
        </button>
      </div>
      <ol aria-live="polite">
        {log.slice(0, shown).map((line, i) => (
          <li key={line} style={{ '--tint': LAYERS[i]?.tint } as CSSProperties}>
            <b>{t(`layers.${LAYERS[i]?.id}.name`)}</b> {line}
          </li>
        ))}
        {run && shown > log.length && (
          <li className={run === 'expired' ? 'end bad' : 'end'}>
            {t(`demo.runs.${run}.end`)}
          </li>
        )}
      </ol>
      {!run && <p className="note">{t('demo.note')}</p>}
    </div>
  );
}
