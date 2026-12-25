import { useTranslation } from 'react-i18next';
import { Link } from 'react-router';
import { timeline } from '../data/timeline';
import { projects } from '../data/projects.data';
import './timeline.css';

const COPY = {
  note: {
    es: 'Cada punto es el día en que se creó el repositorio en GitHub.',
    en: 'Each point is the day the repository was created on GitHub.',
  },
  now: { es: 'Ahora', en: 'Now' },
  repos: {
    es: (n: number) => (n === 1 ? '1 repositorio' : `${n} repositorios`),
    en: (n: number) => (n === 1 ? '1 repository' : `${n} repositories`),
  },
} as const;

/** El camino de Felipe, repositorio a repositorio, hasta Kodetto.Ai. */
export function Timeline() {
  const { i18n } = useTranslation();
  const lang = i18n.resolvedLanguage === 'en' ? 'en' : 'es';
  const month = new Intl.DateTimeFormat(lang, {
    month: 'short',
    day: 'numeric',
    timeZone: 'UTC',
  });
  const kodetto = projects.find((p) => p.id === 'kodetto');
  return (
    <div className="timeline">
      <p className="timeline-note">{COPY.note[lang]}</p>
      {timeline().map(({ year, steps }) => (
        <section key={year} aria-label={year}>
          <h3>
            {year} <small>{COPY.repos[lang](steps.length)}</small>
          </h3>
          <ol>
            {steps.map(({ date, project }) => (
              <li key={project.id}>
                <time dateTime={date}>{month.format(new Date(date))}</time>
                <Link to={`/proyectos/${project.slug}`}>
                  {project.name[lang]}
                </Link>
                <span>{project.technologies.slice(0, 3).join(' · ')}</span>
              </li>
            ))}
          </ol>
        </section>
      ))}
      {kodetto && (
        <section className="timeline-now" aria-label={COPY.now[lang]}>
          <h3>{COPY.now[lang]}</h3>
          <ol>
            <li>
              <Link to={`/proyectos/${kodetto.slug}`}>
                {kodetto.name[lang]}
              </Link>
              <span>{kodetto.technologies.slice(0, 3).join(' · ')}</span>
            </li>
          </ol>
        </section>
      )}
    </div>
  );
}
