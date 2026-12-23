import { useTranslation } from 'react-i18next';
import { navigationItems, NavigationLink } from './NavigationLink';
export function DesktopNavigation() {
  const { t } = useTranslation('navigation');
  return (
    <nav className="pipe-desktop-nav" aria-label={t('label')}>
      {navigationItems.map((item) => (
        <NavigationLink key={item.key} item={item} />
      ))}
    </nav>
  );
}
