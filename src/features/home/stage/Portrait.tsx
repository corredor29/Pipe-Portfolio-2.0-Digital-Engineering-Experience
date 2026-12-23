import small from '@/assets/images/pipe-640.webp';
import medium from '@/assets/images/pipe-1100.webp';
import large from '@/assets/images/pipe-1820.webp';
import { useEffect, type Ref } from 'react';
import { removeEarlyPortrait } from '@/shared/lib/early-portrait';
import { useTranslation } from 'react-i18next';
export function Portrait({
  ref,
  hidden = false,
}: {
  ref?: Ref<HTMLImageElement>;
  hidden?: boolean;
}) {
  const { t } = useTranslation('stage');
  // Si se sale antes de que cargue, tampoco debe quedarse.
  useEffect(() => removeEarlyPortrait, []);
  return (
    <img
      onLoad={removeEarlyPortrait}
      onError={removeEarlyPortrait}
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
