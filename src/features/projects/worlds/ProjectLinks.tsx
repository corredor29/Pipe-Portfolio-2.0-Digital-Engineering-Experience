import { useTranslation } from 'react-i18next';
import { useLocalized } from './useLocalized';
import type { Project } from '../types/project.types';
export function ProjectLinks({
  project,
  className,
}: {
  project: Project;
  className?: string;
}) {
  const { t } = useTranslation('worlds');
  const tr = useLocalized();
  return project.links.map(({ label, url }) => (
    <a
      key={url}
      className={className}
      href={url}
      // Un archivo propio se descarga; lo demás se abre en otra pestaña.
      {...(url.startsWith('/')
        ? { download: true }
        : { target: '_blank', rel: 'noreferrer' })}
      aria-label={
        url.includes('github.com')
          ? t('github', { label: tr(label), name: tr(project.name) })
          : undefined
      }
    >
      {tr(label)}
    </a>
  ));
}
