import { resumePath } from '@/shared/config/resume';
import { useEffect, useState } from 'react';
import { useLocation } from 'react-router';
import { useTranslation } from 'react-i18next';
import { PipeLogo } from '../branding/PipeLogo';
import { PipeArrow } from '../branding/PipeArrow';
import { DesktopNavigation } from './DesktopNavigation';
import { MobileNavigation } from './MobileNavigation';
import { LanguageSwitcher } from './LanguageSwitcher';
import '@/styles/navigation.css';
export function Navbar() {
  const { pathname } = useLocation();
  const { t } = useTranslation('navigation');
  const [surface, setSurface] = useState('ice');
  useEffect(() => {
    if (pathname !== '/' || typeof IntersectionObserver === 'undefined') return;
    const line = 96;
    let observer: IntersectionObserver;
    function observe() {
      observer?.disconnect();
      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries)
            if (entry.isIntersecting)
              setSurface(
                entry.target.getAttribute('data-nav-surface') || 'ice',
              );
        },
        {
          rootMargin: `-${line}px 0px -${Math.max(0, innerHeight - line - 2)}px 0px`,
        },
      );
      document
        .querySelectorAll('[data-nav-surface]')
        .forEach((e) => observer.observe(e));
    }
    observe();
    window.addEventListener('resize', observe, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', observe);
    };
  }, [pathname]);
  return (
    <header
      className="pipe-navbar"
      data-surface={pathname === '/' ? surface : 'ink'}
    >
      <PipeLogo />
      <DesktopNavigation />
      <div className="pipe-navbar-tools">
        <LanguageSwitcher />
        <a
          className="pipe-nav-cv"
          href={resumePath}
          download
          aria-label={t('resume')}
        >
          CV
          <PipeArrow />
        </a>
        <MobileNavigation />
      </div>
    </header>
  );
}
