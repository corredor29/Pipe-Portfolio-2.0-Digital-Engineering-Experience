import { useEffect, useState } from 'react';
import { Link } from 'react-router';
import { AuthorNav } from '../evolution/AuthorNav';
import { PipeArrow } from '../evolution/PipeArrow';
import { FinalHero } from './FinalHero';
import { FinalBridge } from './FinalBridge';
import { FlagshipProject } from './FlagshipProject';
import { ProjectSample, ProjectIndex } from './ProjectSample';
import { finalContent } from './content';
import type { Language } from '../evolution/content';
import '../evolution/beyond-code.css';
import './final-signature.css';
export default function FinalSignaturePage() {
  const [language, setLanguage] = useState<Language>(() => {
    try {
      return localStorage.getItem('pipe-art-language') === 'en' ? 'en' : 'es';
    } catch {
      return 'es';
    }
  });
  const [essential, setEssential] = useState(false);
  const copy = finalContent[language];
  useEffect(() => {
    try {
      localStorage.setItem('pipe-art-language', language);
    } catch {
      /* In-memory preference remains usable. */
    }
  }, [language]);
  const items = [
    { id: 'bc-hero', label: copy.home },
    { id: 'bc-work', label: copy.work },
    { id: 'bc-about', label: copy.about },
    { id: 'bc-journey', label: copy.journey },
    { id: 'bc-contact', label: copy.contact },
  ];
  return (
    <div
      className="bc-lab fs-lab"
      lang={language}
      data-motion={essential ? 'essential' : 'full'}
    >
      <title>Pipe / Beyond Code — Final Signature</title>
      <meta name="robots" content="noindex, nofollow" />
      <a className="bc-skip" href="#fs-main">
        {copy.skip}
      </a>
      <div className="fs-lab-strip">
        <span>PIPE / FINAL SIGNATURE</span>
        <span>{copy.review}</span>
        <details>
          <summary aria-label={copy.compare}>
            <span className="fs-compare-long">{copy.compare}</span>
            <span className="fs-compare-short">
              {language === 'es' ? 'Comparar' : 'Compare'}
            </span>
          </summary>
          <nav aria-label={copy.compare}>
            <Link to="/design-lab?concept=a1">A.1 / Editorial Signature</Link>
            <Link to="/design-lab?concept=a2">A.2 / Cinematic Editorial</Link>
            <Link to="/design-lab?concept=a3">
              A.3 / Experimental Signature
            </Link>
          </nav>
        </details>
      </div>
      <AuthorNav
        copy={copy}
        language={language}
        onLanguage={setLanguage}
        items={items}
      />
      <main id="fs-main" tabIndex={-1}>
        <FinalHero
          copy={copy}
          essential={essential}
          onEssential={() => setEssential(!essential)}
        />
        <section id="bc-work" data-bc-section tabIndex={-1} className="fs-work">
          <FinalBridge copy={copy} essential={essential} />
          <FlagshipProject copy={copy} />
          <ProjectSample copy={copy} />
          <ProjectIndex copy={copy} />
        </section>
        <section
          className="fs-profile bc-grid"
          id="bc-about"
          data-bc-section
          tabIndex={-1}
        >
          <span>03 / {copy.about}</span>
          <h2>
            Felipe Corredor.
            <br />
            Full Stack Developer.
          </h2>
          <p>{copy.profileText}</p>
        </section>
        <section
          id="bc-journey"
          data-bc-section
          tabIndex={-1}
          className="fs-journey bc-grid"
        >
          <span>04 / {copy.journey}</span>
          <p>{copy.journeyText}</p>
        </section>
        <section
          id="bc-contact"
          data-bc-section
          tabIndex={-1}
          className="fs-contact bc-grid"
        >
          <span>05 / {copy.contact}</span>
          <h2>{copy.contactLead}</h2>
          <a href="mailto:corredorsilvafelipe8@gmail.com">
            {copy.contactLink}
            <PipeArrow direction="up" />
          </a>
        </section>
      </main>
      <footer className="fs-footer">
        <span>{copy.footer}</span>
        <a href="mailto:corredorsilvafelipe8@gmail.com">
          corredorsilvafelipe8@gmail.com
        </a>
        <a href="#bc-hero" aria-label={copy.home}>
          <PipeArrow direction="up" />
        </a>
      </footer>
    </div>
  );
}
