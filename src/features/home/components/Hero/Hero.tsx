import { lazy, Suspense, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { useMediaQuery } from '@/shared/hooks/useMediaQuery';
import { HeroIntroduction } from './HeroIntroduction';
import { HeroTypography } from './HeroTypography';
import { HeroPortrait } from './HeroPortrait';
import { HeroActions } from './HeroActions';
const LocalScrollMotion = lazy(
  () => import('../../animations/LocalScrollMotion'),
);
export function Hero({
  essential,
  onEssential,
}: {
  essential: boolean;
  onEssential: () => void;
}) {
  const { t } = useTranslation('signature');
  const ref = useRef<HTMLElement>(null);
  const fine = useMediaQuery('(hover:hover) and (pointer:fine)');
  const reduced = useMediaQuery('(prefers-reduced-motion:reduce)');
  return (
    <section
      ref={ref}
      id="beyond-code"
      className="fs-hero"
      data-ready="true"
      data-nav-surface="ice"
      tabIndex={-1}
    >
      <HeroIntroduction />
      <div className="fs-art bc-grid">
        <HeroTypography />
        <HeroPortrait />
        <HeroTypography outline />
        <span className="fs-register" aria-hidden="true">
          +
        </span>
      </div>
      <HeroActions essential={essential || reduced} />
      <button
        className="fs-motion-control"
        type="button"
        onClick={onEssential}
        aria-pressed={essential || reduced}
        disabled={reduced}
      >
        {essential || reduced ? t('motionOff') : t('motionOn')}
      </button>
      {fine && !reduced && !essential && (
        <Suspense fallback={null}>
          <LocalScrollMotion target={ref} kind="portrait" />
        </Suspense>
      )}
    </section>
  );
}
