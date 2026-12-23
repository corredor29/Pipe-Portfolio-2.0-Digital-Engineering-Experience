import type { FinalCopy } from './content';
import { Link } from 'react-router';
import { media } from '@/shared/lib/signature-media';
import { PipeArrow } from '@/shared/components/branding/PipeArrow';
import type { ProjectPreviewCopy } from './signature.types';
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
export function ProjectIndex({ copy }: { copy: FinalCopy }) {
  const items = [
    { name: 'Kodetto.Ai', href: '#fs-kodetto' },
    { name: 'AutoTallerManager', href: '#fs-autotaller' },
    { name: 'NexusOdonto', href: '/proyectos/nexusodonto' },
    { name: 'SmartInventory', href: '/proyectos/smartinventory' },
    { name: 'Gestor de vuelos', href: '/proyectos/gestor-de-vuelos' },
  ];
  return (
    <nav className="fs-project-index" aria-label={copy.indexLabel}>
      <div>
        <span>{copy.indexLabel}</span>
        <p>{copy.sampleNote}</p>
      </div>
      <ol>
        {items.map((item, index) => (
          <li key={item.name}>
            <a href={item.href}>
              <span className="fs-index-number">
                {String(index + 1).padStart(2, '0')}
              </span>
              <span>{item.name}</span>
              <PipeArrow direction="up" />
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
