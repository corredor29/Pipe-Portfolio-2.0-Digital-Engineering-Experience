import { useState } from 'react';
import { Link } from 'react-router';
import { useTranslation } from 'react-i18next';
import { languageOf } from '@/shared/types/content';
import { PipeArrow } from '@/shared/components/branding/PipeArrow';
import { projects } from '../../data/legacy-projects.data';
import type { Project } from '../../types/legacy-project.types';
const categories = ['all', 'web', 'api', 'automation', 'software'] as const;
function category(project: Project) {
  if (project.technologies.includes('N8n')) return 'automation';
  if (project.technologies.includes('FastAPI')) return 'api';
  if (project.technologies.includes('HTML')) return 'web';
  return 'software';
}
export function ProjectArchive() {
  const { t, i18n } = useTranslation('exhibition');
  const lang = languageOf(i18n.resolvedLanguage || 'es');
  const [filter, setFilter] = useState<(typeof categories)[number]>('all');
  const archived = projects.filter((p) => p.historical);
  const visible = archived.filter(
    (p) => filter === 'all' || category(p) === filter,
  );
  return (
    <section
      className="work-archive"
      id="archive"
      aria-labelledby="archive-title"
    >
      <header>
        <span>ARCHIVE / {String(archived.length).padStart(2, '0')}</span>
        <h2 id="archive-title">{t('archive')}</h2>
        <p>{t('archiveNote')}</p>
      </header>
      <div
        className="work-archive-filters"
        role="group"
        aria-label={t('filter')}
      >
        {categories.map((value) => (
          <button
            type="button"
            key={value}
            aria-pressed={filter === value}
            onClick={() => setFilter(value)}
          >
            {t(value)}
          </button>
        ))}
      </div>
      <p className="work-archive-status" aria-live="polite">
        {t('archiveCount', { count: visible.length })}
      </p>
      <ol>
        {visible.map((p) => (
          <li key={p.slug}>
            <div>
              <span>{t(category(p))}</span>
              <h3>
                <Link to={`/proyectos/${p.slug}`}>
                  {p.name}
                  <PipeArrow direction="up" />
                </Link>
              </h3>
              <p>{p.summary[lang]}</p>
            </div>
            <div className="work-archive-side">
              <span>{p.technologies.join(' / ')}</span>
              {p.repositories.map((repo) => (
                <a
                  key={repo.url}
                  href={repo.url}
                  target="_blank"
                  rel="noreferrer"
                >
                  {t('code')} / {repo.label}
                </a>
              ))}
            </div>
          </li>
        ))}
      </ol>
      {visible.length === 0 && <p>{t('empty')}</p>}
    </section>
  );
}
