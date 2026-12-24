import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { rules } from './rules';

/** Horas de la demo, en minutos, y quién tiene ya cita (1) en cada una. */
const SLOTS = [
  { time: '9:00', at: 540, busy: '100' },
  { time: '11:00', at: 660, busy: '110' },
  { time: '12:30', at: 750, busy: '000' },
  { time: '15:00', at: 900, busy: '111' },
] as const;
const CODE = `if (lunchStartTime < lunchEndTime &&
    apptStart < lunchEndTime &&
    apptEnd > lunchStartTime)
{
    return false;
}`;

type Answer = { kind: 'idle' | 'wait' | 'fuera' | 'lleno' | 'error' };
type Booked = { kind: 'ok'; dentist: string };

/** La agenda de NexusOdonto: el horario lo decide su propio C#. */
export function Agenda() {
  const { t } = useTranslation('worlds');
  const [picked, setPicked] = useState<(typeof SLOTS)[number]>();
  const [answer, setAnswer] = useState<Answer | Booked>({ kind: 'idle' });
  const [code, setCode] = useState(false);

  const book = async (slot: (typeof SLOTS)[number]) => {
    setPicked(slot);
    setAnswer({ kind: 'wait' });
    try {
      const [kind, dentist] = (await rules())
        .Agendar(slot.at, slot.busy)
        .split('|');
      setAnswer(
        kind === 'ok'
          ? { kind, dentist: dentist! }
          : { kind: kind as 'fuera' | 'lleno' },
      );
    } catch {
      setAnswer({ kind: 'error' });
    }
  };

  return (
    <section className="agenda" aria-labelledby="agenda-title">
      <h2 id="agenda-title">{t('ride.agenda.title')}</h2>
      <p>{t('ride.agenda.text')}</p>
      <div className="agenda-slots" role="group" aria-labelledby="agenda-title">
        {SLOTS.map((slot) => (
          <button
            type="button"
            key={slot.time}
            aria-pressed={picked === slot}
            disabled={answer.kind === 'wait'}
            onClick={() => void book(slot)}
          >
            {slot.time}
          </button>
        ))}
      </div>
      <ul className="agenda-team">
        {[0, 1, 2].map((i) => (
          <li
            key={i}
            data-busy={picked?.busy[i] === '1'}
            data-chosen={answer.kind === 'ok' && answer.dentist === `${i + 1}`}
          >
            <strong>{t('ride.agenda.dentist', { n: i + 1 })}</strong>
            {picked && (
              <span>
                {t(`ride.agenda.${picked.busy[i] === '1' ? 'busy' : 'free'}`)}
              </span>
            )}
          </li>
        ))}
      </ul>
      <p className="agenda-said" role="status">
        {t(`ride.agenda.${answer.kind}`, {
          n: answer.kind === 'ok' ? answer.dentist : '',
          time: picked?.time,
        })}
      </p>
      <button
        type="button"
        className="agenda-see"
        aria-expanded={code}
        onClick={() => setCode(!code)}
      >
        {t('ride.agenda.see')}
      </button>
      {code && (
        <figure className="agenda-code">
          <pre tabIndex={0}>
            <code>{CODE}</code>
          </pre>
          <figcaption>{t('ride.agenda.source')}</figcaption>
        </figure>
      )}
    </section>
  );
}
