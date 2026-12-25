import { useEffect, useState } from 'react';
import { win } from '@/shared/lib/wins';
import { useTranslation } from 'react-i18next';
import { HOURS, PATIENTS, busyAt, fresh, matches, open, wish } from './clinic';
import { rules } from './rules';

const CODE = `if (lunchStartTime < lunchEndTime &&
    apptStart < lunchEndTime &&
    apptEnd > lunchStartTime)
{
    return false;
}`;
const DENTISTS = [1, 2, 3] as const;

type Said =
  | { key: 'idle' | 'wait' | 'fuera' | 'lleno' | 'error' | 'gone' }
  | { key: 'ok' | 'wished'; dentist: number };

/** Llena el día: tú das la hora y NexusOdonto reparte con su propio C#. */
export function Agenda({ still }: { still: boolean }) {
  const { t } = useTranslation('worlds');
  const [day, setDay] = useState(fresh);
  const [turn, setTurn] = useState(0);
  const [points, setPoints] = useState(0);
  const [said, setSaid] = useState<Said>({ key: 'idle' });
  const [code, setCode] = useState(false);

  const done = turn >= PATIENTS;
  useEffect(() => {
    if (done) win('nexus');
  }, [done]);
  const busy = said.key === 'wait';
  const wants = wish(turn);
  const booked = day.filter((b) => b.patient).length;

  const book = async (at: number) => {
    if (busy || done) return;
    setSaid({ key: 'wait' });
    try {
      const [kind, value] = (await rules())
        .Agendar(at, busyAt(day, at))
        .split('|');
      if (kind !== 'ok') return setSaid({ key: kind as 'fuera' | 'lleno' });
      const dentist = Number(value);
      const wished = matches(wants, at);
      setDay((now) => [...now, { at, dentist, patient: turn + 1 }]);
      setPoints((n) => n + (wished ? 15 : 10));
      setSaid({ key: wished ? 'wished' : 'ok', dentist });
      setTurn((n) => n + 1);
    } catch {
      setSaid({ key: 'error' });
    }
  };
  const again = () => {
    setDay(fresh());
    setTurn(0);
    setPoints(0);
    setSaid({ key: 'idle' });
  };

  return (
    <section className="agenda" aria-labelledby="agenda-title">
      <header className="game-head">
        <h2 id="agenda-title">{t('ride.agenda.title')}</h2>
        <p>{t('ride.agenda.text')}</p>
      </header>
      <div className="agenda-play">
        {done ? (
          <p className="patient">
            <b>{t('ride.agenda.closed', { booked, total: PATIENTS })}</b>
          </p>
        ) : (
          <p className="patient" key={turn}>
            <span>{t('ride.agenda.patient', { n: turn + 1 })}</span>
            <b>{t(`ride.agenda.wish.${wants}`)}</b>
            {!still && (
              <i
                className="patience"
                style={{
                  animationDuration: `${Math.max(6, 14 - turn)}s`,
                  animationPlayState:
                    said.key !== 'idle' && !busy ? 'running' : 'paused',
                }}
                onAnimationEnd={() => {
                  setTurn((n) => n + 1);
                  setSaid({ key: 'gone' });
                }}
              />
            )}
          </p>
        )}
        <div
          className="agenda-slots"
          role="group"
          aria-label={t('ride.agenda.hours')}
        >
          {HOURS.map((hour) => (
            <button
              type="button"
              key={hour.at}
              aria-disabled={busy || done}
              onClick={() => void book(hour.at)}
            >
              {hour.time}
            </button>
          ))}
        </div>
        <p className="agenda-said" role="status" data-said={said.key}>
          {'dentist' in said
            ? t(`ride.agenda.${said.key}`, {
                dentist: t('ride.agenda.dentist', { n: said.dentist }),
              })
            : said.key === 'idle'
              ? ''
              : t(`ride.agenda.${said.key}`)}
        </p>
        <div className="shop-row">
          {done && (
            <button type="button" className="shop-buy" onClick={again}>
              {t('ride.agenda.again')}
            </button>
          )}
          <button
            type="button"
            className="shop-plain"
            aria-expanded={code}
            onClick={() => setCode(!code)}
          >
            {code ? t('ride.closeCode') : t('ride.agenda.openCode')}
          </button>
        </div>
        {code && (
          <pre className="agenda-code">
            <code>{CODE}</code>
          </pre>
        )}
      </div>
      <div className="agenda-app">
        <p className="agenda-brand">
          NexusOdonto <small>{t('ride.agenda.live')}</small>
        </p>
        <dl className="agenda-stats">
          {(
            [
              ['today', booked],
              ['free', open(day)],
              ['points', points],
            ] as const
          ).map(([name, value]) => (
            <div key={name}>
              <dt>{t(`ride.agenda.stats.${name}`)}</dt>
              <dd key={value}>{value}</dd>
            </div>
          ))}
        </dl>
        <table className="agenda-day">
          <caption className="sr-only">{t('ride.agenda.calendar')}</caption>
          <thead>
            <tr>
              <td />
              {DENTISTS.map((n) => (
                <th scope="col" key={n}>
                  {t('ride.agenda.dentist', { n })}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {HOURS.slice(0, -1).map((hour) => (
              <tr key={hour.at} data-lunch={hour.at === 750}>
                <th scope="row">{hour.time}</th>
                {hour.at === 750 ? (
                  <td colSpan={3}>{t('ride.agenda.lunch')}</td>
                ) : (
                  DENTISTS.map((n) => {
                    const b = day.find(
                      (x) => x.at === hour.at && x.dentist === n,
                    );
                    return (
                      <td key={n}>
                        {b && (
                          <span data-new={!!b.patient}>
                            {b.patient
                              ? t('ride.agenda.patient', { n: b.patient })
                              : t('ride.agenda.taken')}
                          </span>
                        )}
                      </td>
                    );
                  })
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
