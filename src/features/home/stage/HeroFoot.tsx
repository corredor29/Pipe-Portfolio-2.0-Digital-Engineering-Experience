import { useCallback, useEffect, useState, type MouseEvent } from 'react';
import { useTranslation } from 'react-i18next';
import { Pile } from '@/shared/components/tech/Pile';
import { TECH } from '@/shared/components/tech/tech.data';
import { resumePath } from '@/shared/config/resume';
import { FACTS, factFor } from './facts.data';
import { Thing } from './Thing';
interface HeroFootProps {
  active?: boolean;
  still?: boolean;
  onStart?: (event: MouseEvent) => void;
}
export function HeroFoot({
  active = true,
  still = false,
  onStart,
}: HeroFootProps) {
  const { t } = useTranslation('stage');
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState<{
    name: string;
    pointer?: string | undefined;
  } | null>(null);
  const fact = picked ? factFor(picked.name) : (FACTS[index] ?? FACTS[0]);
  const next = () => {
    setPicked(null);
    setIndex((i) => (i + 1) % FACTS.length);
  };
  const pick = useCallback(
    (name: string | null, pointer?: string) =>
      setPicked(name ? { name, pointer } : null),
    [],
  );
  // Con el dedo no hay «salir»: a los seis segundos sigue el relato.
  useEffect(() => {
    if (!picked || picked.pointer === 'mouse') return;
    const timer = setTimeout(() => setPicked(null), 6000);
    return () => clearTimeout(timer);
  }, [picked]);
  const names = picked
    ? [picked.name, ...fact.tech.filter((name) => name !== picked.name)]
    : fact.tech;
  return (
    <div className="hero-foot" data-paused={!active || !!picked}>
      <div className="hello">
        <Thing name={fact.art} />
        <p className="big">Felipe Corredor</p>
        <p className="line role">{t('role')}</p>
        <p className="line fact" key={fact.key}>
          <span>{t(`facts.${fact.key}`)}</span>
        </p>
        <button
          type="button"
          className="flow-pipe"
          onClick={next}
          aria-label={t('another')}
        >
          {still ? t('anotherShort') : <i key={index} onAnimationEnd={next} />}
        </button>
        <div className="actions">
          <a className="go" href="#kodetto" onClick={onStart}>
            {t('work')}
          </a>
          <a className="go" href={resumePath} download>
            {t('resume')}
          </a>
        </div>
      </div>
      <div className="side">
        <Pile lit={fact.tech} active={active} still={still} onPick={pick} />
        <p className="big">C# / .NET</p>
        <p className="line names" aria-hidden="true">
          {names.length ? names.join(', ') : t('idle')}
        </p>
        <p className="sr">
          {t('techList', { list: TECH.map((tech) => tech.name).join(', ') })}
        </p>
        <div className="actions">
          <a className="go" href="#contacto">
            {t('available')}
          </a>
        </div>
      </div>
    </div>
  );
}
