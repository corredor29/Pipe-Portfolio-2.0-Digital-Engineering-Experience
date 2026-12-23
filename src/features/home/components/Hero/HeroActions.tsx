import { useTranslation } from 'react-i18next';
import { PipeArrow } from '@/shared/components/branding/PipeArrow';
export function HeroActions({ essential }: { essential: boolean }) {
  const { t } = useTranslation('signature');
  return (
    <div className="fs-hero-actions bc-grid">
      <p className="fs-philosophy">{t('philosophy')}</p>
      <div className="fs-actions">
        <a
          href="#selected-work"
          className="fs-primary"
          onPointerMove={(event) => {
            if (
              essential ||
              event.pointerType !== 'mouse' ||
              !matchMedia(
                '(hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference)',
              ).matches
            )
              return;
            const r = event.currentTarget.getBoundingClientRect();
            event.currentTarget.style.setProperty(
              '--magnetic-x',
              `${Math.max(-6, Math.min(6, (event.clientX - r.left - r.width / 2) * 0.06))}px`,
            );
            event.currentTarget.style.setProperty(
              '--magnetic-y',
              `${Math.max(-6, Math.min(6, (event.clientY - r.top - r.height / 2) * 0.06))}px`,
            );
          }}
          onPointerLeave={(event) => {
            event.currentTarget.style.removeProperty('--magnetic-x');
            event.currentTarget.style.removeProperty('--magnetic-y');
          }}
          onBlur={(event) => {
            event.currentTarget.style.removeProperty('--magnetic-x');
            event.currentTarget.style.removeProperty('--magnetic-y');
          }}
        >
          <span>{t('heroLink')}</span>
          <PipeArrow />
        </a>
        <a
          className="fs-resume"
          href="/documents/HojaDeVida_FelipeCorreder.pdf"
          download
        >
          {t('cvShort')}
          <PipeArrow direction="up" />
        </a>
      </div>
      <a className="fs-scroll" href="#selected-work">
        <span>{t('scroll')}</span>
        <span className="fs-scroll-track" aria-hidden="true">
          <span />
        </span>
      </a>
    </div>
  );
}
