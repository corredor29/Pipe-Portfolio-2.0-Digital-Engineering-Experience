import { useTranslation } from 'react-i18next';
import { exhibitionProject, graphExcerpt } from '../../data/selected-work.data';
import { exhibitionMedia } from '../../data/exhibition-media';
import { ProjectHeading } from '../ProjectShowcase/ProjectHeading';
import { ProjectMetadata } from '../ProjectMetadata/ProjectMetadata';
import { ProjectMedia } from '../ProjectMedia/ProjectMedia';
export function SmartInventoryShowcase() {
  const { t } = useTranslation('exhibition');
  const project = exhibitionProject('smartinventory');
  return (
    <article
      id="work-smart"
      className="project-exhibition work-smart"
      data-project={project.slug}
      data-nav-surface="ink"
      aria-labelledby={`title-${project.slug}`}
    >
      <ProjectHeading project={project} number="04" category="commerce" />
      <p className="work-display-copy">{t('smartLead')}</p>
      <div className="work-smart-system">
        <div className="work-smart-store">
          <span className="work-system-index">01 / STOREFRONT</span>
          <ProjectMedia
            media={exhibitionMedia.smart}
            alt={t('smartAlt')}
            caption={t('smartCapture')}
            sizes="(max-width:672px) 90vw, 44vw"
          />
        </div>
        <div className="work-smart-api">
          <span className="work-system-index">02 / API</span>
          <strong>.NET</strong>
          <code>POST /chat/message</code>
          <p>{t('smartApi')}</p>
        </div>
        <figure className="work-smart-agent">
          <figcaption>03 / AGENT — Python + LangGraph</figcaption>
          <pre>
            <code>{graphExcerpt}</code>
          </pre>
          <p>{t('graphSource')}</p>
        </figure>
      </div>
      <p className="work-system-description">{t('smartArchitecture')}</p>
      <details className="work-screenshot-disclosure">
        <summary>{t('catalogAssetAction')}</summary>
        <ProjectMedia
          media={exhibitionMedia.laptop}
          alt={t('laptopAlt')}
          caption={t('laptopCapture')}
        />
      </details>
      <ProjectMetadata project={project} />
    </article>
  );
}
