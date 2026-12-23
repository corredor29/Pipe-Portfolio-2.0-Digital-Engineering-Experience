import { Link, useLocation } from 'react-router';
import { useTranslation } from 'react-i18next';
import { PipeArrow } from '../branding/PipeArrow';
export const navigationItems = [
  { to: '/', key: 'inicio' },
  { to: '/proyectos', key: 'proyectos' },
  { to: '/sobre-mi', key: 'sobreMi' },
  { to: '/sobre-mi#experience', key: 'journey' },
  { to: '/contacto', key: 'contacto' },
] as const;
export function NavigationLink({
  item,
  index,
  onSelect,
}: {
  item: (typeof navigationItems)[number];
  index?: number;
  onSelect?: () => void;
}) {
  const { t } = useTranslation('navigation');
  const { pathname, hash } = useLocation();
  const active =
    item.key === 'journey'
      ? pathname === '/sobre-mi' && hash === '#experience'
      : item.key === 'sobreMi'
        ? pathname === '/sobre-mi' && hash !== '#experience'
        : item.to === '/'
          ? pathname === '/'
          : pathname.startsWith(item.to);
  return (
    <Link
      to={item.to}
      aria-current={active ? 'page' : undefined}
      onClick={onSelect}
      className="pipe-nav-link"
    >
      {index !== undefined && (
        <span className="pipe-nav-number" aria-hidden="true">
          {String(index + 1).padStart(2, '0')}
        </span>
      )}
      <span>{t(item.key)}</span>
      {index !== undefined && <PipeArrow direction="up" />}
    </Link>
  );
}
