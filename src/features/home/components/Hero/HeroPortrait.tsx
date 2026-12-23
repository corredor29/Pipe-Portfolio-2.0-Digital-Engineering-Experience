import { useTranslation } from 'react-i18next';
import { media } from '@/shared/lib/signature-media';
export function HeroPortrait() {
  const { t } = useTranslation('signature');
  return (
    <figure className="fs-portrait">
      <div className="fs-print-plane" aria-hidden="true" />
      <div className="fs-portrait-motion">
        <div className="fs-photo-treatment">
          <picture>
            <source
              type="image/avif"
              srcSet={media.portraitAvif.set}
              sizes="(max-width:672px) 65vw, (max-width:1088px) 48vw, (min-width:1920px) 560px, 38vw"
            />
            <img
              crossOrigin="anonymous"
              src={media.portrait.src}
              srcSet={media.portrait.set}
              sizes="(max-width:672px) 65vw, (max-width:1088px) 48vw, (min-width:1920px) 560px, 38vw"
              width={1200}
              height={1600}
              alt={t('photoAlt')}
              fetchPriority="high"
              decoding="async"
            />
          </picture>
        </div>
      </div>
      <figcaption>{t('heroCredit')}</figcaption>
    </figure>
  );
}
