import { Fragment, useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { projects } from '../data/projects.data';
import { MiniProject } from './MiniProject';
import { useLocalized } from './useLocalized';
import type { ProjectId } from '../types/project.types';
const MINIS = projects.filter((project) => project.tier === 'mini');
/** Los proyectos pequeños, de uno en uno. En el teléfono es un acordeón. */
export function Minis() {
  const { t } = useTranslation('worlds');
  const tr = useLocalized();
  const [open, setOpen] = useState<ProjectId | undefined>(MINIS[0]?.id);
  const tapped = useRef<HTMLButtonElement>(null);
  // En el teléfono, al cerrarse el proyecto anterior la lista sube: se recoloca el que tocaste.
  useEffect(() => {
    const button = tapped.current;
    if (button && button.getBoundingClientRect().top < 0)
      button.scrollIntoView({ block: 'start', behavior: 'instant' });
  }, [open]);
  return (
    <div className="pf">
      <section className={`minis m-${open}`} aria-labelledby="mas">
        <h2 id="mas">{t('more')}</h2>
        {MINIS.map((project) => (
          <Fragment key={project.id}>
            <button
              type="button"
              className="m-pick"
              aria-expanded={project.id === open}
              aria-controls={`mini-${project.id}`}
              onClick={(event) => {
                tapped.current = event.currentTarget;
                setOpen(project.id);
              }}
            >
              {tr(project.name)}
            </button>
            <MiniProject
              project={project}
              heading="h3"
              hidden={project.id !== open}
            />
          </Fragment>
        ))}
      </section>
      <p className="shots-note">{t('note')}</p>
    </div>
  );
}
