import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useLocalized } from './useLocalized';
import { shotUrl } from '../data/shots';
import type { Project, ProjectShot } from '../types/project.types';
export function Shot({
  shot,
  shown = true,
}: {
  shot: ProjectShot;
  shown?: boolean;
}) {
  const tr = useLocalized();
  return (
    <img
      src={shotUrl(shot.src)}
      alt={tr(shot.alt)}
      width={shot.width}
      height={shot.height}
      loading="lazy"
      decoding="async"
      data-on={shown}
      aria-hidden={!shown}
    />
  );
}
/** Pantalla grande con pestañas y, si existe, la versión de teléfono al lado. */
export function Screens({ project }: { project: Project }) {
  const { t } = useTranslation('worlds');
  const tr = useLocalized();
  const [at, setAt] = useState(0);
  const wide = project.shots.filter((shot) => !shot.phone);
  const phone = project.shots.find((shot) => shot.phone);
  return (
    <div className="w-screens" data-phone={!!phone}>
      <div className="w-frame">
        {wide.map((shot, i) => (
          <Shot key={shot.src} shot={shot} shown={i === at} />
        ))}
      </div>
      {phone && (
        <div className="w-phone">
          <Shot shot={phone} />
        </div>
      )}
      <div
        className="w-tabs"
        role="group"
        aria-label={t('screensOf', { name: tr(project.name) })}
      >
        {wide.map((shot, i) => (
          <button
            type="button"
            key={shot.src}
            aria-pressed={i === at}
            onClick={() => setAt(i)}
          >
            {shot.label && tr(shot.label)}
          </button>
        ))}
      </div>
    </div>
  );
}
