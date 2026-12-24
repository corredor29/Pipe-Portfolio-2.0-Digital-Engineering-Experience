import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Link } from 'react-router';
import { useTranslation } from 'react-i18next';
import { Ball } from '@/shared/components/tech/Ball';
import { Phones } from './Phones';
import { ProjectLinks } from './ProjectLinks';
import { Screens } from './Screens';
import { Terminal } from './Terminal';
import { useLocalized } from './useLocalized';
import type { Project } from '../types/project.types';
import './fonts';
import './worlds.css';
// Alto real de cada apartado ya pintado: al volver atrás, la página mide lo mismo.
const heights = new Map<string, number>();
/** Un proyecto con la paleta, la letra y las formas de su propio código. */
export function World({
  project,
  heading: Heading,
  ridden = false,
}: {
  project: Project;
  heading: 'h1' | 'h2';
  /** El tramo de tubería ya mostró el nombre. */
  ridden?: boolean;
}) {
  const { t } = useTranslation('worlds');
  const tr = useLocalized();
  const box = useRef<HTMLElement>(null);
  const [seen, setSeen] = useState(false);
  const { id, view } = project;
  const name = tr(project.name);
  const page = Heading === 'h1';
  useLayoutEffect(() => {
    const el = box.current;
    const known = heights.get(id);
    if (!el || page) return;
    if (known) el.style.containIntrinsicBlockSize = `auto ${known}px`;
    return () => {
      // El navegador suma el relleno aparte: se guarda solo el contenido.
      const { paddingTop, paddingBottom } = getComputedStyle(el);
      heights.set(
        id,
        el.clientHeight - parseFloat(paddingTop) - parseFloat(paddingBottom),
      );
    };
  }, [id, page]);
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const { dataset } = document.documentElement;
    const enter = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        setSeen(true);
        enter.disconnect();
      },
      { threshold: 0.12 },
    );
    // La barra toma los colores del proyecto que tiene debajo.
    const under = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) dataset.world = id;
        else if (dataset.world === id) delete dataset.world;
      },
      { rootMargin: '0px 0px -95% 0px' },
    );
    enter.observe(el);
    under.observe(el);
    return () => {
      enter.disconnect();
      under.disconnect();
      if (dataset.world === id) delete dataset.world;
    };
  }, [id]);
  return (
    <article
      className={`world w-${id}${ridden ? ' w-ridden' : ''}`}
      ref={box}
      id={id}
      data-seen={seen}
    >
      <div className="w-head">
        <Heading
          className={ridden ? 'sr' : 'w-title'}
          tabIndex={-1}
          aria-label={name}
        >
          {project.title
            .split('|')
            .map((part, i) => (i % 2 ? <i key={i}>{part}</i> : part))}
        </Heading>
        <p className="w-what">{tr(project.what)}</p>
      </div>
      {view === 'terminal' ? (
        <Terminal id={id} />
      ) : view === 'phones' ? (
        <Phones project={project} />
      ) : (
        <Screens project={project} />
      )}
      <div className="w-info">
        {project.fact && <p className="w-fact">{tr(project.fact)}</p>}
        {project.role && <p className="w-role">{tr(project.role)}</p>}
        <div>
          <div className="w-tech" aria-hidden="true">
            {project.technologies.map((tech) => (
              <Ball key={tech} name={tech} />
            ))}
          </div>
          <p className="sr">
            {t('madeWith', { list: project.technologies.join(', ') })}
          </p>
        </div>
        <div className="actions">
          <ProjectLinks project={project} className="w-link" />
          {!page && (
            <Link
              className="w-more"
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
