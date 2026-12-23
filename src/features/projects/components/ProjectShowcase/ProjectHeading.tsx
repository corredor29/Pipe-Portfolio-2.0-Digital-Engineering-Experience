import type { ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import type { Project } from '../../types/legacy-project.types';
export function ProjectHeading({
  project,
  number,
  category,
  children,
}: {
  project: Project;
  number: string;
  category: string;
  children?: ReactNode;
}) {
  const { t } = useTranslation('exhibition');
  return (
    <header className="work-heading">
      <p className="work-kicker">
        <span>
          {number} / {t(category)}
        </span>
        <span>{t('selectedLabel')}</span>
      </p>
      <h3 id={`title-${project.slug}`} aria-label={project.name}>
        {children || project.name}
      </h3>
    </header>
  );
}
