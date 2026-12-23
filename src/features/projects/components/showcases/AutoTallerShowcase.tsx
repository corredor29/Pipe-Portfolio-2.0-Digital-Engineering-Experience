import { useTranslation } from 'react-i18next';
import { exhibitionProject } from '../../data/selected-work.data';
import { exhibitionMedia } from '../../data/exhibition-media';
import { ProjectHeading } from '../ProjectShowcase/ProjectHeading';
import { ProjectMetadata } from '../ProjectMetadata/ProjectMetadata';
import { ProjectMedia } from '../ProjectMedia/ProjectMedia';
export function AutoTallerShowcase() {
  const { t } = useTranslation('exhibition');
  const project = exhibitionProject('autotaller-manager');
  return (
    <article
      id="work-autotaller"
      className="project-exhibition work-auto"
      data-project={project.slug}
      data-nav-surface="paper"
      aria-labelledby={`title-${project.slug}`}
    >
      <ProjectHeading project={project} number="02" category="business">
        AutoTaller
        <br />
        Manager
      </ProjectHeading>
      <div className="work-auto-layout">
        <div className="work-auto-product">
          <p className="work-display-copy">{t('autoLead')}</p>
          <ProjectMedia
            media={exhibitionMedia.auto}
            alt={t('autoAlt')}
            caption={t('autoCapture')}
            sizes="(max-width:672px) 90vw, 56vw"
          />
        </div>
        <figure className="work-architecture">
          <figcaption>{t('dependencies')}</figcaption>
          <dl>
            <div>
              <dt>Api</dt>
              <dd>
                → Application
                <br />→ Infrastructure
              </dd>
            </div>
            <div>
              <dt>Application</dt>
              <dd>→ Domain</dd>
            </div>
            <div>
              <dt>Infrastructure</dt>
              <dd>
                → Application
                <br />→ Domain
              </dd>
            </div>
            <div>
              <dt>Domain</dt>
              <dd>{t('domainCore')}</dd>
            </div>
          </dl>
          <p>{t('autoArchitectureNote')}</p>
        </figure>
      </div>
      <div className="work-auto-functions">
        <span>{t('autoOrders')}</span>
        <span>{t('autoAudit')}</span>
        <span>EF Core / PostgreSQL</span>
      </div>
      <ProjectMetadata project={project} />
    </article>
  );
}
