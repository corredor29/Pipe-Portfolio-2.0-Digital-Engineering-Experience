import { useTranslation } from 'react-i18next';
import { languageOf } from '@/shared/types/content';
import type { Project } from '../types/legacy-project.types';
import { ProjectGallery } from './ProjectGallery';
export function ProjectDetail({ project }: { project: Project }) {
  const { t, i18n } = useTranslation('projects');
  const language = languageOf(i18n.resolvedLanguage || 'es');
  return (
    <article>
      <p>{project.description?.[language] || project.summary[language]}</p>
      {project.architecture && (
        <section>
          <h2>{t('modalArchitecture')}</h2>
          <p>{project.architecture[language]}</p>
        </section>
      )}
      {project.features[language].length > 0 && (
        <section>
          <h2>{t('modalFeatures')}</h2>
          <ul>
            {project.features[language].map((feature) => (
              <li key={feature}>{feature}</li>
            ))}
          </ul>
        </section>
      )}
      <ProjectGallery images={project.gallery} />
      <ul className="links">
        {project.repositories.map((repository) => (
          <li key={repository.url}>
            <a href={repository.url} target="_blank" rel="noreferrer">
              {repository.label}
            </a>
          </li>
        ))}
        {project.demo && (
          <li>
            <a href={project.demo} target="_blank" rel="noreferrer">
              {t('demo')}
            </a>
          </li>
        )}
      </ul>
    </article>
  );
}
