import { useState } from 'react';
import { Link } from 'react-router';
import { PipeArrow } from '@/shared/components/branding/PipeArrow';
import { useMediaQuery } from '@/shared/hooks/useMediaQuery';
import { media } from '@/shared/lib/signature-media';
import type { ProjectPreviewCopy } from '../../data/signature.types';
export function FlagshipProject({ copy }: { copy: ProjectPreviewCopy }) {
  const wide = useMediaQuery('(min-width:673px)');
  const [view, setView] = useState<'adaptive' | 'desktop' | 'mobile'>(
    'adaptive',
  );
  const isMobile = view === 'mobile' || (view === 'adaptive' && !wide);
  const image = isMobile ? media.mobile : media.desktop;
  return (
    <article
      className="fs-flagship"
      data-nav-surface="ink"
      id="fs-kodetto"
      aria-labelledby="fs-kodetto-title"
    >
      <div className="fs-project-header bc-grid">
        <div>
          <span>01 / Flagship</span>
          <h3 id="fs-kodetto-title">Kodetto.Ai</h3>
        </div>
        <p>{copy.productLead}</p>
        <PipeArrow direction="up" />
      </div>
      <div className={`fs-product-scene ${isMobile ? 'is-mobile-view' : ''}`}>
        <span className="fs-scene-word" aria-hidden="true">
          KODETTO
        </span>
        <figure className="fs-product-frame">
          <figcaption>
            <span>Kodetto.Ai</span>
            <span>{copy.publicLabel}</span>
          </figcaption>
          <div className="fs-product-window">
            <img
              key={isMobile ? 'mobile' : 'desktop'}
              src={image.src}
              srcSet={image.set}
              sizes={
                isMobile
                  ? '(max-width:672px) 78vw, 340px'
                  : '(max-width:672px) 90vw, 76vw'
              }
              width={isMobile ? 520 : 1100}
              height={isMobile ? 1100 : 700}
              alt={isMobile ? copy.mobileAlt : copy.desktopAlt}
              loading="lazy"
              decoding="async"
            />
          </div>
        </figure>
        {wide && !isMobile && (
          <figure className="fs-phone-peek">
            <div>
              <img
                src={media.mobile.src}
                srcSet={media.mobile.set}
                sizes="240px"
                alt={copy.mobileAlt}
                width={520}
                height={1100}
                loading="lazy"
                decoding="async"
              />
            </div>
            <figcaption>{copy.mobile}</figcaption>
          </figure>
        )}
        <div
          className="fs-product-switch"
          role="group"
          aria-label={copy.chooseView}
        >
          <button
            type="button"
            aria-pressed={!isMobile}
            onClick={() => setView('desktop')}
          >
            {copy.desktop}
          </button>
          <button
            type="button"
            aria-pressed={isMobile}
            onClick={() => setView('mobile')}
          >
            {copy.mobile}
          </button>
        </div>
      </div>
      <div className="fs-product-caption">
        <span>{copy.sourceNote}</span>
        <span>{copy.mediaLabel ?? 'Web / IA / Software'}</span>
      </div>
      <div className="fs-product-description bc-grid">
        <p>{copy.productText}</p>
        <dl>
          <div>
            <dt>{copy.participation}</dt>
            <dd>{copy.projectRole}</dd>
          </div>
          <div>
            <dt>{copy.technologies}</dt>
            <dd>
              C# · .NET · PostgreSQL
              <br />
              React · TypeScript · Tailwind CSS
            </dd>
          </div>
        </dl>
        <Link to="/proyectos/kodetto-ai" className="fs-case-link">
          {copy.projectLink}
          <PipeArrow direction="up" />
        </Link>
        <span className="fs-case-note">{copy.caseNote}</span>
      </div>
    </article>
  );
}
