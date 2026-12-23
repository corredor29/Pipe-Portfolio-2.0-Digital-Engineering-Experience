import { useTranslation } from 'react-i18next';
import { languageOf } from '@/shared/types/content';
import { PipeArrow } from '@/shared/components/branding/PipeArrow';
import { Link } from 'react-router';
import type { Project } from '../../types/legacy-project.types';
export function ProjectMetadata({ project }: { project: Project }) {
  const { t, i18n } = useTranslation('exhibition');
  const lang = languageOf(i18n.resolvedLanguage || 'es');
  return (
    <div className="work-metadata">
      <p className="work-description">{project.summary[lang]}</p>
      <dl>
        <div>
          <dt>{t('participation')}</dt>
          <dd>{project.role?.[lang] || t('rolePending')}</dd>
        </div>
        <div>
          <dt>{t('stack')}</dt>
          <dd>{project.technologies.join(' · ')}</dd>
        </div>
      </dl>
      <div className="work-actions">
        <Link
          className="work-case"
          to={`/proyectos/${project.slug}`}
          aria-label={t('caseNamed', { name: project.name })}
        >
          {t('case')}
          <PipeArrow direction="up" />
        </Link>
        {project.repositories.length > 0 && (
          <details className="work-repositories">
            <summary>{t('repositories')}</summary>
            <ul>
              {project.repositories.map((repo) => (
                <li key={repo.url}>
                  <a href={repo.url} target="_blank" rel="noreferrer">
                    {repo.label}
                    <PipeArrow direction="up" />
                  </a>
                </li>
              ))}
            </ul>
          </details>
        )}
      </div>
    </div>
  );
}
