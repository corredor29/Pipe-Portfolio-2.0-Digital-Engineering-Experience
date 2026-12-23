import { lazy, Suspense, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { useMediaQuery } from '@/shared/hooks/useMediaQuery';
import { PipeArrow } from '@/shared/components/branding/PipeArrow';
const LocalScrollMotion = lazy(
  () => import('../../animations/LocalScrollMotion'),
);
export function HeroTransition({ essential }: { essential: boolean }) {
  const { t } = useTranslation('signature');
  const ref = useRef<HTMLDivElement>(null);
  const fine = useMediaQuery('(hover:hover) and (pointer:fine)');
  const reduced = useMediaQuery('(prefers-reduced-motion:reduce)');
  const animated = fine && !reduced && !essential;
  return (
    <div
      ref={ref}
      className={`fs-bridge ${animated ? 'is-animated' : ''}`}
      data-nav-surface="ink"
    >
      <div className="fs-bridge-inner bc-grid">
        <span>01 / {t('selected')}</span>
        <h2>{t('bridgeLine')}</h2>
        <PipeArrow />
      </div>
      <div className="fs-bridge-ink" aria-hidden="true">
        <div className="fs-bridge-inner bc-grid">
          <span>01 / {t('selected')}</span>
          <div className="fs-bridge-duplicate">{t('bridgeLine')}</div>
          <PipeArrow />
        </div>
      </div>
      {animated && (
        <Suspense fallback={null}>
          <LocalScrollMotion target={ref} kind="bridge" />
        </Suspense>
      )}
    </div>
  );
}
