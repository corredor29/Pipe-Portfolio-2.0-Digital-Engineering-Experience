import { Link } from 'react-router';
import { useTranslation } from 'react-i18next';
import { languageOf } from '@/shared/types/content';
import type { Project } from '../types/legacy-project.types';
export function ProjectCard({ project }: { project: Project }) {
  const { t, i18n } = useTranslation('projects');
  const language = languageOf(i18n.resolvedLanguage || 'es');
  return (
    <article className="project-item">
      <h2>
        <Link to={`/proyectos/${project.slug}`}>{project.name}</Link>
      </h2>
      {project.featured && <p className="text-accent">{t('featured')}</p>}
      <p>{project.summary[language]}</p>
      <p className="text-muted">{project.technologies.join(' · ')}</p>
    </article>
  );
}
