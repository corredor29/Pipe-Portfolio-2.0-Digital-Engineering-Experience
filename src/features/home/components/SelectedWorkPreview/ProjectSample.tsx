import { Link } from 'react-router';
import { media } from '@/shared/lib/signature-media';
import { PipeArrow } from '@/shared/components/branding/PipeArrow';
import type { ProjectPreviewCopy } from '../../data/signature.types';
export function ProjectSample({ copy }: { copy: ProjectPreviewCopy }) {
  return (
    <article
      className="fs-second bc-grid"
      data-nav-surface="paper"
      id="fs-autotaller"
      aria-labelledby="fs-auto-title"
    >
      <div className="fs-second-heading">
        <span>{copy.secondLabel}</span>
        <h3 id="fs-auto-title">
          AutoTaller
          <br />
          Manager<span aria-hidden="true">↗</span>
        </h3>
        <p>{copy.secondLead}</p>
      </div>
      <figure className="fs-auto-visual">
        <img
          src={media.auto.src}
          srcSet={media.auto.set}
          sizes="(max-width:672px) 90vw, 54vw"
          alt={copy.autoAlt ?? 'AutoTallerManager / interfaz original'}
          width={1100}
          height={528}
          loading="lazy"
          decoding="async"
        />
        <figcaption>.NET / C# / React</figcaption>
      </figure>
      <div className="fs-second-copy">
        <p>{copy.secondText}</p>
        <Link to="/proyectos/autotaller-manager">
          {copy.secondLink}
          <PipeArrow direction="up" />
        </Link>
      </div>
    </article>
  );
}
