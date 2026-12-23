import small from '@/assets/images/pipe-640.webp';
import medium from '@/assets/images/pipe-1100.webp';
import large from '@/assets/images/pipe-1820.webp';
import type { Ref } from 'react';
import { useTranslation } from 'react-i18next';
export function Portrait({
  ref,
  hidden = false,
}: {
  ref?: Ref<HTMLImageElement>;
  hidden?: boolean;
}) {
  const { t } = useTranslation('stage');
  return (
    <img
      className="portrait"
      ref={ref}
      data-hidden={hidden}
      src={medium}
      srcSet={`${small} 640w, ${medium} 1100w, ${large} 1820w`}
      sizes="(max-width: 760px) 90vw, 50vw"
      width="1820"
      height="1945"
      fetchPriority="high"
      alt={t('portrait')}
    />
  );
}
