import { useEffect, useRef, type CSSProperties } from 'react';
import { useTranslation } from 'react-i18next';
import { Demo } from './Demo';
import { HeroFoot } from './HeroFoot';
import { HeroTitle } from './HeroTitle';
import { LAYERS } from './layers.data';
import { Portrait } from './Portrait';
import { useLayers } from './useLayers';
import './stage.css';
function Painted({
  canvas,
  label,
}: {
  canvas: HTMLCanvasElement | undefined;
  label: string;
}) {
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (canvas) box.current?.replaceChildren(canvas);
  }, [canvas]);
  return <div className="painted" ref={box} role="img" aria-label={label} />;
}
/** Portada y capas sin 3D ni animaciones. */
export function StillStage() {
  const { t } = useTranslation('stage');
  const canvases = useLayers(true);
  return (
    <div className="pf still">
      <section className="still-hero">
        <div className="disc" />
        <HeroTitle />
        <Portrait />
        <HeroFoot still />
      </section>
      <section className="still-layers">
        <h2>{t('inside')}</h2>
        <Demo />
        {LAYERS.map(({ id, tint }, i) => (
          <article key={id} style={{ '--tint': tint } as CSSProperties}>
            <div>
              <p className="tag">{t(`layers.${id}.name`)}</p>
              <h3>{t(`layers.${id}.title`)}</h3>
              <p>{t(`layers.${id}.text`)}</p>
            </div>
            <Painted
              canvas={canvases?.[i]}
              label={t('layerLabel', { name: t(`layers.${id}.name`) })}
            />
          </article>
        ))}
      </section>
    </div>
  );
}
