import { useLocation } from 'react-router';
import { useTranslation } from 'react-i18next';
import { resumePath } from '@/shared/config/resume';
import { useMotionMode } from '@/shared/motion/MotionMode';
import { PipeLogo } from '../branding/PipeLogo';
import { DesktopNavigation } from './DesktopNavigation';
import { MobileNavigation } from './MobileNavigation';
import { LanguageSwitcher } from './LanguageSwitcher';
import '@/styles/navigation.css';
export function Navbar() {
  const { pathname } = useLocation();
  const { t } = useTranslation('navigation');
  const { still, locked, setStill } = useMotionMode();
  const home = pathname === '/';
  return (
    <header className="pipe-navbar" data-home={home}>
      <PipeLogo />
      <DesktopNavigation />
      <div className="pipe-navbar-tools">
        {home && !locked && (
          <button
            type="button"
            className="pipe-motion"
            aria-pressed={still}
            onClick={() => {
              window.scrollTo(0, 0);
              setStill(!still);
            }}
          >
            {t(still ? 'motionOn' : 'motionOff')}
          </button>
        )}
        <LanguageSwitcher />
        <a
          className="pipe-nav-cv"
          href={resumePath}
          download
          aria-label={t('resume')}
        >
          CV
        </a>
        <MobileNavigation />
      </div>
    </header>
  );
}
