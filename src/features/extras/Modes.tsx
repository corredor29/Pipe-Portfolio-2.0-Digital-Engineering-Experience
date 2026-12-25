import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router';
import { resumePath } from '@/shared/config/resume';
import type { Lang } from './commands';
import './extras.css';

type Audience = 'recruiter' | 'dev';
const KEY = 'portfolio-audience';
const COPY = {
  group: { es: 'Cómo ver el portafolio', en: 'How to view the portfolio' },
  recruiter: { es: 'Reclutador', en: 'Recruiter' },
  dev: { es: 'Programador', en: 'Developer' },
  resume: { es: 'Descargar CV', en: 'Download resume' },
  contact: { es: 'Contactar', en: 'Contact' },
} as const;

function saved(): Audience {
  try {
    return localStorage.getItem(KEY) === 'recruiter' ? 'recruiter' : 'dev';
  } catch {
    return 'dev';
  }
}

/**
 * Dos formas de ver lo mismo. Reclutador quita el código y deja a mano la hoja
 * de vida y el contacto; programador lo enseña todo.
 */
export function Modes() {
  const { i18n } = useTranslation();
  const lang: Lang = i18n.resolvedLanguage === 'en' ? 'en' : 'es';
  const [audience, setAudience] = useState(saved);
  useEffect(() => {
    const { dataset } = document.documentElement;
    if (audience === 'recruiter') dataset.audience = 'recruiter';
    else delete dataset.audience;
    try {
      localStorage.setItem(KEY, audience);
    } catch {
      /* La elección vale igual durante la visita. */
    }
  }, [audience]);
  return (
    <div className="modes">
      {audience === 'recruiter' && (
        <>
          <a className="modes-go" href={resumePath} download>
            {COPY.resume[lang]}
          </a>
          <Link className="modes-go" to="/contacto">
            {COPY.contact[lang]}
          </Link>
        </>
      )}
      <div className="modes-pick" role="group" aria-label={COPY.group[lang]}>
        {(['recruiter', 'dev'] as const).map((option) => (
          <button
            type="button"
            key={option}
            aria-pressed={audience === option}
            onClick={() => setAudience(option)}
          >
            {COPY[option][lang]}
          </button>
        ))}
      </div>
    </div>
  );
}
