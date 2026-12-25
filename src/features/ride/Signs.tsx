import type { CSSProperties, ReactNode, Ref } from 'react';
import { useTranslation } from 'react-i18next';
import { education } from '@/features/education';
import { experiences } from '@/features/experience';
import { BallFace, ballStyle } from '@/shared/components/tech/Ball';
import { TECH } from '@/shared/components/tech/tech.data';
import type { RideId } from './path';

/** Altura de cada letrero, en pantallas, y lado libre de la tubería. */
const PLACES: Record<
  Exclude<RideId, 'contact'>,
  readonly [number, 'left' | 'right'][]
> = {
  smart: [
    [0.02, 'left'],
    [0.98, 'right'],
    [1.95, 'left'],
  ],
  nexus: [
    [0, 'right'],
    [1.1, 'left'],
    [2.15, 'right'],
    [2.9, 'right'],
  ],
  pingpong: [
    [0, 'right'],
    [1.1, 'left'],
    [2.3, 'right'],
  ],
};
const STACK = [
  ['backend', ['C#', '.NET', 'ASP.NET Core', 'EF Core']],
  ['data', ['PostgreSQL', 'MySQL', 'Oracle', 'SQLite']],
  ['web', ['React', 'TypeScript', 'Vue', 'Tailwind']],
  ['ai', ['Python', 'LangChain', 'LangGraph', 'n8n']],
] as const;

interface Card {
  kicker: string;
  title: string;
  text?: string;
  extra?: ReactNode;
}

/** Lo que se cuenta de Felipe mientras el erizo avanza. */
export function Signs({
  id,
  ref,
}: {
  id: Exclude<RideId, 'contact'>;
  ref: Ref<HTMLDivElement>;
}) {
  const { t, i18n } = useTranslation('worlds');
  const language = i18n.resolvedLanguage === 'en' ? 'en' : 'es';
  const cards: Card[] =
    id === 'smart'
      ? experiences.map((item) => ({
          kicker: t('ride.experience'),
          title: item.name,
          text: item.role[language],
          extra: <p>{item.description[language]}</p>,
        }))
      : id === 'nexus'
        ? STACK.map(([key, names]) => ({
            kicker: t('ride.knows'),
            title: t(`ride.stack.${key}`),
            text: names.join(', '),
            extra: (
              <div className="sign-balls" aria-hidden="true">
                {TECH.filter((tech) =>
                  (names as readonly string[]).includes(tech.name),
                ).map((tech) => (
                  <span key={tech.name} style={ballStyle(tech)}>
                    <BallFace tech={tech} />
                  </span>
                ))}
              </div>
            ),
          }))
        : [
            ...education.map((item) => ({
              kicker: t('ride.education'),
              title: item.institution,
              text: item.qualification[language],
              extra: <p>{item.period}</p>,
            })),
            {
              kicker: t('ride.how'),
              title: t('ride.teamTitle'),
              text: t('ride.teamText'),
            },
          ];
  return (
    <div className="signs" ref={ref}>
      {cards.map((card, i) => {
        const [y, side] = PLACES[id][i]!;
        return (
          <div
            key={card.title}
            className="sign-spot"
            data-side={side}
            data-y={y}
            data-in="false"
            style={{ '--y': y } as CSSProperties}
          >
            <div className="sign">
              <p className="sign-kicker">{card.kicker}</p>
              <h3>{card.title}</h3>
              {card.text && <p className="sign-text">{card.text}</p>}
              {card.extra}
            </div>
          </div>
        );
      })}
    </div>
  );
}
