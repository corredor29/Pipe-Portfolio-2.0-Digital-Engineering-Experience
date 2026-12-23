import { useEffect, useState, useSyncExternalStore } from 'react';
import { useTranslation } from 'react-i18next';
import kodettoUrl from '@/assets/projects/shots/kodetto-capa.webp';
import { LAYERS } from './layers.data';
import { paintLayers } from './painters';
const NARROW = '(max-width: 760px)';
function subscribe(notify: () => void) {
  const query = matchMedia(NARROW);
  query.addEventListener('change', notify);
  return () => query.removeEventListener('change', notify);
}
export function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = () => reject(new Error(`No se pudo cargar ${src}`));
    image.src = src;
  });
}
/** Dibuja las cuatro capas cuando `enabled` lo permite. Sin imagen, siguen los textos. */
export function useLayers(enabled: boolean): HTMLCanvasElement[] | null {
  const { t, i18n } = useTranslation('stage');
  const language = i18n.resolvedLanguage;
  const compact = useSyncExternalStore(
    subscribe,
    () => matchMedia(NARROW).matches,
  );
  const [canvases, setCanvases] = useState<HTMLCanvasElement[] | null>(null);
  useEffect(() => {
    if (!enabled) return;
    let live = true;
    const copy = LAYERS.map(({ id }) => ({
      name: t(`layers.${id}.name`),
      lines:
        id === 'interfaz'
          ? []
          : (t(`layers.${id}.lines`, { returnObjects: true }) as string[]),
    }));
    Promise.all([
      loadImage(kodettoUrl),
      document.fonts?.load('600 30px "Pipe Grotesk"'),
    ])
      .then(([image]) => {
        if (live) setCanvases(paintLayers(image, compact, copy));
      })
      .catch(() => {});
    return () => {
      live = false;
    };
  }, [enabled, compact, language, t]);
  return canvases;
}
