import {
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type PointerEvent,
} from 'react';
import { win } from '@/shared/lib/wins';
import { useTranslation } from 'react-i18next';
import body from './mascot/body.webp';
import { BALL, MINE, THEIRS, court, type Scene } from './court';
import { point, rating, server, standings, winner, type Side } from './match';
import { serve, step } from './rally';

// El set empieza avanzado para que se decida en pocos puntos.
const START = { you: 8, hog: 8 };
const BASE = 1000;
const COLS = [
  'played',
  'won',
  'lost',
  'setsFor',
  'setsAgainst',
  'pts',
] as const;

const fresh = (): Scene => ({
  state: { ...serve('you', 0.5) },
  trail: [],
  sparks: [],
  flash: { color: MINE, left: 0 },
  live: false,
});

/** Un set contra el erizo: a un lado se juega y al otro lo anota PingPongPage. */
export function PingPong({ still }: { still: boolean }) {
  const { t } = useTranslation('worlds');
  const [score, setScore] = useState(START);
  const [rally, setRally] = useState(false);
  const [said, setSaid] = useState<string>('start');
  const [hits, setHits] = useState(0);
  const canvas = useRef<HTMLCanvasElement>(null);
  const scene = useRef<Scene>(null);
  const aim = useRef(0.5);
  const keys = useRef(0);
  const champ = winner(score);
  useEffect(() => {
    if (champ === 'you') win('pingpong');
  }, [champ]);

  const give = (side: Side) => {
    const next = point(score, side);
    setScore(next);
    setRally(false);
    const end = winner(next);
    setSaid(end ? `set.${end}` : `point.${side}`);
  };
  // El bucle del lienzo llama siempre a la versión con el marcador al día.
  const scored = useRef(give);
  useEffect(() => {
    scored.current = give;
  });

  useEffect(() => {
    const el = canvas.current;
    const c = el?.getContext('2d');
    if (!el || !c) return;
    const hog = new Image();
    hog.src = body;
    const s = (scene.current ??= fresh());
    let w = 0;
    let h = 0;
    let frame = 0;
    let last = performance.now();
    const draw = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.033);
      last = now;
      if (el.clientWidth !== w || el.clientHeight !== h) {
        w = el.clientWidth;
        h = el.clientHeight;
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        el.width = w * dpr;
        el.height = h * dpr;
        c.setTransform(dpr, 0, 0, dpr, 0, 0);
      }
      aim.current = Math.max(
        0,
        Math.min(1, aim.current + keys.current * dt * 1.4),
      );
      s.state.you += (aim.current - s.state.you) * Math.min(1, dt * 18);
      if (s.live) {
        const event = step(s.state, dt);
        const { x, y } = s.state.ball;
        s.trail.push({ x, y });
        if (s.trail.length > 9) s.trail.shift();
        if (event === 'hit') {
          setHits((n) => n + 1);
          for (let i = 0; i < 10; i++)
            s.sparks.push({
              x,
              y,
              vx: (Math.random() - 0.5) * 0.7,
              vy: (Math.random() - 0.5) * 0.4,
              life: 1,
            });
        }
        if (event === 'you' || event === 'hog') {
          s.live = false;
          s.flash = { color: event === 'you' ? MINE : THEIRS, left: 1 };
          scored.current(event);
        }
      }
      for (const p of s.sparks) {
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.life -= dt * 2.6;
      }
      s.sparks = s.sparks.filter((p) => p.life > 0);
      s.flash.left = Math.max(0, s.flash.left - dt * 1.6);
      court(c, w, h, s, hog);
      frame = requestAnimationFrame(draw);
    };
    frame = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(frame);
  }, []);

  const press = () => {
    if (champ) {
      setScore(START);
      setSaid('start');
      return;
    }
    if (still) return give(Math.random() < 0.6 ? 'you' : 'hog');
    const s = scene.current;
    if (!s || s.live) return;
    const you = s.state.you;
    s.state = { ...serve(server(score)), you, hog: s.state.hog };
    s.trail = [];
    s.live = true;
    setHits(0);
    setRally(true);
    setSaid('playing');
  };
  const move = (e: PointerEvent<HTMLCanvasElement>) => {
    const box = e.currentTarget.getBoundingClientRect();
    // La mesa ocupa el 86 % del ancho del lienzo.
    aim.current = Math.max(
      0,
      Math.min(1, ((e.clientX - box.left) / box.width - 0.07) / 0.86),
    );
  };
  const key = (e: KeyboardEvent, down: boolean) => {
    const way = { ArrowLeft: -1, ArrowRight: 1 }[e.key];
    if (!way) return;
    e.preventDefault();
    keys.current = down ? way : 0;
  };

  const action = champ ? 'again' : still ? 'play' : rally ? 'playing' : 'serve';
  const [high, low] = [
    Math.max(score.you, score.hog),
    Math.min(score.you, score.hog),
  ];
  // Los mismos avisos que da el marcador de PingPongPage.
  const rule = champ
    ? 'done'
    : high < 11
      ? 'minimum'
      : low >= 10 && high === low
        ? 'deuce'
        : 'advantage';

  return (
    <section className="pong" aria-labelledby="pong-title">
      <header className="pong-head">
        <h2 id="pong-title">{t('ride.table.title')}</h2>
        <p>{t(still ? 'ride.table.rules' : 'ride.table.how')}</p>
      </header>
      <div
        className="pong-play"
        onKeyDown={(e) => key(e, true)}
        onKeyUp={(e) => key(e, false)}
      >
        {!still && (
          <canvas
            className="pong-court"
            ref={canvas}
            aria-hidden="true"
            onPointerMove={move}
            onPointerDown={(e) => {
              move(e);
              if (!champ) press();
            }}
          />
        )}
        <button
          type="button"
          className="pong-go"
          onClick={press}
          aria-disabled={rally && !champ}
        >
          {t(`ride.table.${action}`)}
        </button>
        <p className="pong-said" role="status">
          {t(`ride.table.${said}`)}
          {hits > 2 && ` ${t('ride.table.streak', { n: hits })}`}
        </p>
      </div>
      <div className="pong-app">
        <p className="pong-brand">
          PingPong<span>Page</span>
          <small>{t('ride.table.live')}</small>
        </p>
        <dl className="pong-score">
          {(['you', 'hog'] as const).map((side) => (
            <div key={side} data-serving={!champ && server(score) === side}>
              <dt>
                {t(`ride.table.${side}`)}
                {!champ && server(score) === side && (
                  <span> · {t('ride.table.serving')}</span>
                )}
              </dt>
              {/* La clave nueva repite el salto del número. */}
              <dd key={score[side]}>{score[side]}</dd>
            </div>
          ))}
        </dl>
        <p className="pong-rule">{t(`ride.table.rule.${rule}`, { n: high })}</p>
        <table className="pong-table">
          <caption>{t('ride.table.standings')}</caption>
          <thead>
            <tr>
              <th scope="col">{t('ride.table.player')}</th>
              {COLS.map((col) => (
                <th scope="col" key={col}>
                  {t(`ride.table.cols.${col}`)}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {standings(champ).map((r, i) => (
              <tr key={r.name} data-me={r.name === 'you'}>
                <th scope="row">
                  <b>{i + 1}</b>
                  {t(`ride.table.${r.name}`)}
                  {r.name === 'you' && champ === 'you' && (
                    <em>{t('ride.table.onfire')}</em>
                  )}
                </th>
                {COLS.map((col) => (
                  <td key={col}>{r[col]}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
        <p className="pong-rating">
          {t('ride.table.rating')}{' '}
          <strong style={{ color: champ ? BALL : undefined }}>
            {champ ? rating(BASE, champ === 'you') : BASE}
          </strong>
        </p>
        <p className="pong-note">{t('ride.table.demo')}</p>
      </div>
    </section>
  );
}
