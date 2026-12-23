import { Link } from 'react-router';
import { useTranslation } from 'react-i18next';
import { projects } from '../data/projects.data';
import type { Project } from '../types/project.types';
import { MiniProject } from '../worlds/MiniProject';
import { World } from '../worlds/World';
import { useLocalized } from '../worlds/useLocalized';
import './project-page.css';
/** El mismo apartado del inicio, con su arquitectura y el paso al siguiente. */
export function ProjectPage({ project }: { project: Project }) {
  const { t } = useTranslation('worlds');
  const tr = useLocalized();
  const at = projects.indexOf(project);
  const around = [
    [t('previous'), projects[at - 1]],
    [t('next'), projects[at + 1]],
  ] as const;
  return (
    <div className="pf project-page">
      {project.tier === 'mini' ? (
        <div className={`minis m-page m-${project.id}`}>
          <MiniProject project={project} heading="h1" />
        </div>
      ) : (
        <World project={project} heading="h1" />
      )}
      {project.architecture && (
        <section className="p-architecture" aria-labelledby="architecture">
          <h2 id="architecture">{t('architecture')}</h2>
          <p>{tr(project.architecture)}</p>
        </section>
      )}
      <nav className="p-around" aria-label={t('others')}>
        {around.map(
          ([label, other]) =>
            other && (
              <Link key={other.id} to={`/proyectos/${other.slug}`}>
                <span>{label}</span> {tr(other.name)}
              </Link>
            ),
        )}
      </nav>
    </div>
  );
}
