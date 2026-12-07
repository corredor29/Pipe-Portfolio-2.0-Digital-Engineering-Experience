import '../design-lab.css';
import { useState, useEffect } from 'react';
import { Link } from 'react-router';
import { AuthorNav } from './AuthorNav';
import { BeyondHero } from './BeyondHero';
import { SelectedWork } from './SelectedWork';
import { PipeArrow } from './PipeArrow';
import { content, variants, type Variant, type Language } from './content';
import './beyond-code.css';
export function BeyondCodeLab({ variant }: { variant: Variant }) {
  const [language, setLanguage] = useState<Language>(() => {
    try {
      return localStorage.getItem('pipe-art-language') === 'en' ? 'en' : 'es';
    } catch {
      return 'es';
    }
  });
  const copy = content[language];
  useEffect(() => {
    try {
      localStorage.setItem('pipe-art-language', language);
    } catch {
      /* Language remains available in memory. */
    }
  }, [language]);
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [variant]);
  return (
    <div
      className={`bc-lab bc-variant-${variant}`}
      lang={language}
      data-variant={variant}
    >
      <title>{`Pipe / Beyond Code / ${variants.find((item) => item.id === variant)?.name}`}</title>
      <meta name="robots" content="noindex, nofollow" />
      <a href="#bc-main" className="bc-skip">
        {copy.skip}
      </a>
      <div className="bc-lab-bar">
        <Link to="/" className="bc-lab-home">
          Pipe <span>/ {copy.lab}</span>
        </Link>
        <nav
          aria-label={
            language === 'es'
              ? 'Evoluciones de Beyond Code'
              : 'Beyond Code evolutions'
          }
        >
          {variants.map((item) => (
            <Link
              key={item.id}
              to={`?concept=${item.query}`}
              aria-label={`${item.label} / ${item.name}`}
              aria-current={variant === item.id ? 'page' : undefined}
            >
              <span>{item.label}</span>
              <span>{item.name}</span>
            </Link>
          ))}
        </nav>
        <Link to="?concept=a" className="bc-archive">
          {copy.archive}
        </Link>
      </div>
      <AuthorNav
        key={variant}
        copy={copy}
        language={language}
        onLanguage={setLanguage}
      />
      <main id="bc-main" tabIndex={-1}>
        <BeyondHero key={variant} variant={variant} copy={copy} />
        <SelectedWork copy={copy} />
        <section
          id="bc-about"
          data-bc-section
          tabIndex={-1}
          className="bc-about bc-grid"
        >
          <span className="bc-section-number">03 / {copy.about}</span>
          <h2>{copy.aboutLead}</h2>
          <div>
            <p>{copy.aboutText}</p>
            <ul>
              <li>{copy.discipline1}</li>
              <li>{copy.discipline2}</li>
              <li>{copy.discipline3}</li>
            </ul>
            <a
              className="bc-about-cv"
              href="/documents/HojaDeVida_FelipeCorreder.pdf"
              download
            >
              {copy.resume}
              <PipeArrow />
            </a>
          </div>
        </section>
        <section
          id="bc-contact"
          data-bc-section
          tabIndex={-1}
          className="bc-contact bc-grid"
        >
          <span className="bc-section-number">04 / {copy.contact}</span>
          <h2>{copy.contactLead}</h2>
          <a
            href="mailto:corredorsilvafelipe8@gmail.com"
            className="bc-contact-link"
          >
            {copy.contactLink}
            <PipeArrow direction="up" />
          </a>
          <a href="mailto:corredorsilvafelipe8@gmail.com" className="bc-email">
            corredorsilvafelipe8@gmail.com
          </a>
        </section>
      </main>
      <footer className="bc-footer">
        <span>{copy.footer}</span>
        <a href="#bc-hero">
          Pipe / Beyond Code <PipeArrow direction="up" />
        </a>
      </footer>
    </div>
  );
}
