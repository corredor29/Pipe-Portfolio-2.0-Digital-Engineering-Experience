import { useTranslation } from 'react-i18next';
import { exhibitionProject } from '../../data/selected-work.data';
import { exhibitionMedia } from '../../data/exhibition-media';
import { ProjectHeading } from '../ProjectShowcase/ProjectHeading';
import { ProjectMetadata } from '../ProjectMetadata/ProjectMetadata';
import { ProjectMedia } from '../ProjectMedia/ProjectMedia';
export function NexusOdontoShowcase() {
  const { t } = useTranslation('exhibition');
  const project = exhibitionProject('nexusodonto');
  return (
    <article
      id="work-nexus"
      className="project-exhibition work-nexus"
      data-project={project.slug}
      data-nav-surface="paper"
      aria-labelledby={`title-${project.slug}`}
    >
      <div className="work-nexus-intro">
        <ProjectHeading project={project} number="03" category="healthcare" />
        <p className="work-display-copy">{t('nexusLead')}</p>
      </div>
      <ProjectMedia
        media={exhibitionMedia.nexus}
        alt={t('nexusAlt')}
        caption={t('nexusCapture')}
      />
      <div className="work-nexus-credit">
        <span>PRODUCT / UX / ENGINEERING</span>
        <p>{t('nexusTeam')}</p>
      </div>
      <ProjectMetadata project={project} />
    </article>
  );
}
