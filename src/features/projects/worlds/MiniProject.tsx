import { Link } from 'react-router';
import { useTranslation } from 'react-i18next';
import { MiniDemo } from './MiniDemo';
import { ProjectLinks } from './ProjectLinks';
import { Shot } from './Screens';
import { useLocalized } from './useLocalized';
import type { Project } from '../types/project.types';
import './fonts';
import './minis.css';
interface MiniProjectProps {
  project: Project;
  heading: 'h1' | 'h3';
  hidden?: boolean;
}
export function MiniProject({
  project,
  heading: Heading,
  hidden = false,
}: MiniProjectProps) {
  const { t } = useTranslation('worlds');
  const tr = useLocalized();
  const name = tr(project.name);
  const [shot] = project.shots;
  return (
    <article
      id={`mini-${project.id}`}
      className={`mini m-${project.id}`}
      hidden={hidden}
    >
      <Heading className="m-title" tabIndex={-1}>
        {name}
      </Heading>
      <div className="m-view">
        {shot ? <Shot shot={shot} /> : <MiniDemo id={project.id} />}
      </div>
      <div className="m-text">
        <p>{tr(project.what)}</p>
        <p className="m-tech">{project.technologies.join(', ')}</p>
        <div className="m-links">
          <ProjectLinks project={project} />
          {Heading === 'h3' && (
            <Link
              to={`/proyectos/${project.slug}`}
              aria-label={t('openLabel', { name })}
            >
              {t('open')}
            </Link>
          )}
        </div>
      </div>
    </article>
  );
}
