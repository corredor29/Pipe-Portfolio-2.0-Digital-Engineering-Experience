import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import body from './mascot/body.webp';
import { point, rating, server, winner, type Side } from './match';

// El set empieza avanzado para que se decida en pocos puntos.
const START = { you: 8, hog: 8 };
const BASE = 1000;
/** A partir de aquí del recorrido la pelota ya se puede golpear. */
const HIT = 0.68;

/** Un set de ping pong contra el erizo, con las reglas de PingPongPage. */
export function PingPong({ still }: { still: boolean }) {
  const { t } = useTranslation('worlds');
  const [score, setScore] = useState(START);
  const [rally, setRally] = useState(false);
  const [said, setSaid] = useState<string>('start');
  const ball = useRef<HTMLSpanElement>(null);
  const swing = useRef<() => void>(() => {});
  const champ = winner(score);

  const give = (side: Side) => {
    const next = point(score, side);
    setScore(next);
    setRally(false);
    const end = winner(next);
    setSaid(end ? `set.${end}` : `point.${side}`);
  };

  useEffect(() => {
    const el = ball.current;
    if (!rally || !el) return;
    let frame = 0;
    let last = performance.now();
    // 0 es el lado del erizo y 1 tu lado.
    let at = 0;
    let way = 1;
    let hits = 0;
    const move = (now: number) => {
      at += (way * Math.min(now - last, 50)) / Math.max(620, 1100 - hits * 90);
      last = now;
      if (way > 0 && at >= 1) return give('hog');
      if (way < 0 && at <= 0) {
        // Cuanto más largo el peloteo, más fácil que el erizo falle.
        if (Math.random() < hits * 0.25) return give('you');
        way = 1;
        at = 0;
      }
      el.style.left = `${8 + at * 84}%`;
      el.style.transform = `translate(-50%, ${-Math.abs(Math.sin(at * Math.PI * 1.5)) * 4.5}rem)`;
      el.dataset.ready = String(way > 0 && at >= HIT);
      frame = requestAnimationFrame(move);
    };
    swing.current = () => {
      // Golpear antes de tiempo no hace nada: se puede volver a intentar.
      if (way < 0 || at < HIT) return;
      way = -1;
      hits += 1;
    };
    frame = requestAnimationFrame(move);
    return () => cancelAnimationFrame(frame);
    // `give` cambia con el marcador, y el peloteo termina antes de que cambie.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [rally]);

  const press = () => {
    if (champ) {
      setScore(START);
      setSaid('start');
    } else if (still) give(Math.random() < 0.6 ? 'you' : 'hog');
    else if (rally) swing.current();
    else setRally(true);
  };
  const action = champ ? 'again' : still ? 'play' : rally ? 'hit' : 'serve';

  return (
    <section className="pong" aria-labelledby="pong-title">
      <h2 id="pong-title">{t('ride.table.title')}</h2>
      <p>{t('ride.table.rules')}</p>
      <div className="pong-court" aria-hidden="true">
        <img className="pong-hog" src={body} alt="" />
        <span className="pong-net" />
        <span className="pong-ball" ref={ball} data-on={rally} />
        <span className="pong-paddle" />
      </div>
      <dl className="pong-score">
        {(['hog', 'you'] as const).map((side) => (
          <div key={side}>
            <dt>
              {t(`ride.table.${side}`)}
              {!champ && server(score) === side && (
                <span> · {t('ride.table.serving')}</span>
              )}
            </dt>
            <dd>{score[side]}</dd>
          </div>
        ))}
      </dl>
      <button type="button" className="pong-go" onClick={press}>
        {t(`ride.table.${action}`)}
      </button>
      <p className="pong-said" role="status">
        {t(`ride.table.${said}`)}
      </p>
      <p className="pong-rating">
        {t('ride.table.rating')}{' '}
        <strong>{champ ? rating(BASE, champ === 'you') : BASE}</strong>
      </p>
    </section>
  );
}
