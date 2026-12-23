import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useMediaQuery } from '@/shared/hooks/useMediaQuery';
import { exhibitionProject } from '../../data/selected-work.data';
import { exhibitionMedia } from '../../data/exhibition-media';
import { ProjectHeading } from '../ProjectShowcase/ProjectHeading';
import { ProjectMetadata } from '../ProjectMetadata/ProjectMetadata';
import { ProjectMedia } from '../ProjectMedia/ProjectMedia';
export function KodettoShowcase() {
  const { t } = useTranslation('exhibition');
  const project = exhibitionProject('kodetto-ai');
  const wide = useMediaQuery('(min-width:673px)');
  const [view, setView] = useState<'adaptive' | 'desktop' | 'mobile'>(
    'adaptive',
  );
  const mobile = view === 'mobile' || (view === 'adaptive' && !wide);
  return (
    <article
      id="work-kodetto"
      className="project-exhibition work-kodetto"
      data-project={project.slug}
      data-nav-surface="ink"
      aria-labelledby={`title-${project.slug}`}
    >
      <ProjectHeading project={project} number="01" category="flagship" />
      <div className="work-kodetto-lead">
        <p>{t('kodettoLead')}</p>
        <img
          className="work-ketto"
          src={exhibitionMedia.ketto.src}
          srcSet={exhibitionMedia.ketto.srcSet}
          sizes="(max-width:672px) 72px, 120px"
          width={320}
          height={320}
          loading="lazy"
          alt=""
        />
      </div>
      <div className={`work-product-stage ${mobile ? 'is-mobile-view' : ''}`}>
        <span className="work-stage-label">KODETTO / SOFTWARE + AI</span>
        <ProjectMedia
          className="work-kodetto-main"
          media={
            mobile
              ? exhibitionMedia.kodettoMobile
              : exhibitionMedia.kodettoDesktop
          }
          alt={t(mobile ? 'kodettoMobileAlt' : 'kodettoDesktopAlt')}
          caption={t('publicCapture')}
          sizes={
            mobile
              ? '(max-width:672px) 78vw, 360px'
              : '(max-width:672px) 90vw, 80vw'
          }
        />
        {wide && !mobile && (
          <ProjectMedia
            className="work-kodetto-phone"
            media={exhibitionMedia.kodettoMobile}
            alt={t('kodettoMobileAlt')}
            caption={t('mobile')}
            sizes="240px"
          />
        )}
        <div
          className="work-view-switch"
          role="group"
          aria-label={t('chooseView')}
        >
          <button
            type="button"
            aria-pressed={!mobile}
            onClick={() => setView('desktop')}
          >
            {t('desktop')}
          </button>
          <button
            type="button"
            aria-pressed={mobile}
            onClick={() => setView('mobile')}
          >
            {t('mobile')}
          </button>
        </div>
      </div>
      <ProjectMetadata project={project} />
    </article>
  );
}
