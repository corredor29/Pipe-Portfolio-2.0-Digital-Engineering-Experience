import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import hog from '@/assets/images/shoulder-hog.webp';
import { GAMES, onWins, wins } from '@/shared/lib/wins';
import { WON, lineFor, spotOf, type Lang } from './lines';
import './guide.css';

/** Deja el mensaje empezado en el formulario, sin pisar lo que ya haya. */
function draft(text: string) {
  const box = document.querySelector<HTMLTextAreaElement>(
    '#contacto textarea[name="message"]',
  );
  if (!box || box.value) return;
  box.value = text;
  box.dispatchEvent(new Event('input', { bubbles: true }));
}

/** El erizo acompaña el recorrido: comenta cada sección y lleva la cuenta. */
export function Guide() {
  const { i18n } = useTranslation();
  const lang: Lang = i18n.resolvedLanguage === 'en' ? 'en' : 'es';
  const [won, setWon] = useState(wins);
  const [spot, setSpot] = useState<string | null>(null);
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const all = won.length === GAMES.length;

  useEffect(
    () =>
      onWins(() => {
        setWon(wins());
        setOpen(true);
      }),
    [],
  );
  useEffect(() => {
    let frame = 0;
    const look = () => {
      frame = 0;
      setSpot(
        spotOf(
          document.elementFromPoint?.(
            window.innerWidth / 2,
            window.innerHeight / 2,
          ) ?? null,
          window.scrollY,
          window.innerHeight,
        ),
      );
    };
    const ask = () => {
      frame ||= requestAnimationFrame(look);
    };
    look();
    window.addEventListener('scroll', ask, { passive: true });
    window.addEventListener('resize', ask);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', ask);
      window.removeEventListener('resize', ask);
    };
  }, []);
  // En cada sitio nuevo habla un momento y luego se calla solo.
  useEffect(() => {
    if (!spot) return;
    setOpen(true);
    const timer = setTimeout(() => setOpen(false), 6000);
    return () => clearTimeout(timer);
  }, [spot, won.length]);

  if (hidden || !spot) return null;
  return (
    <aside className="guide" data-open={open || all}>
      <div className="guide-say" role="status">
        <p>{all ? WON.all[lang] : lineFor(spot, lang)}</p>
        {all && (
          <a href="#contacto" onClick={() => draft(WON.draft[lang])}>
            {WON.write[lang]}
          </a>
        )}
        <button
          type="button"
          className="guide-hide"
          aria-label={WON.hide[lang]}
          onClick={() => setHidden(true)}
        >
          ×
        </button>
      </div>
      <button
        type="button"
        className="guide-hog"
        aria-label={WON.talk[lang]}
        aria-expanded={open || all}
        onClick={() => setOpen((is) => !is)}
      >
        <img src={hog} width="262" height="262" alt="" />
        <span title={WON.some[lang]}>
          <span className="sr-only">{WON.some[lang]}: </span>
          {won.length}/{GAMES.length}
        </span>
      </button>
    </aside>
  );
}
