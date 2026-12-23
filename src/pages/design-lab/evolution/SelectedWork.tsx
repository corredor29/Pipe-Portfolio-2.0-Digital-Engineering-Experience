import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Link } from 'react-router';
import desktop from './assets/kodetto-desktop.webp';
import mobile from './assets/kodetto-mobile.webp';
import logo from '../assets/kodetto-logo.png';
import { PipeArrow } from './PipeArrow';
import type { Copy } from './content';
export function SelectedWork({ copy }: { copy: Copy }) {
  const reduced = useReducedMotion();
  const [view, setView] = useState<'desktop' | 'mobile'>('desktop');
  return (
    <section
      id="bc-work"
      className="bc-work"
      data-bc-section
      tabIndex={-1}
      aria-labelledby="bc-selected-title"
    >
      <div className="bc-bridge">
        <div className="bc-bridge-content bc-grid">
          <span className="bc-section-number">02 / {copy.selected}</span>
          <motion.h2
            id="bc-selected-title"
            initial={reduced ? false : { opacity: 0.25, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{
              duration: reduced ? 0 : 0.65,
              ease: [0.22, 1, 0.36, 1],
            }}
            viewport={{ once: true }}
          >
            {copy.bridge}
          </motion.h2>
          <PipeArrow />
        </div>
        <div className="bc-continuity" aria-hidden="true">
          <motion.span
            initial={reduced ? false : { x: -24, opacity: 0.5 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: reduced ? 0 : 0.6 }}
          >
            SELECTED WORK
          </motion.span>
        </div>
      </div>
      <article className="bc-flagship" aria-labelledby="bc-project-title">
        <div className="bc-project-heading bc-grid">
          <div>
            <span className="bc-section-number">{copy.firstWork}</span>
            <h3 id="bc-project-title">Kodetto.Ai</h3>
          </div>
          <p>{copy.projectLead}</p>
          <span className="bc-project-arrow" aria-hidden="true">
            <PipeArrow direction="up" />
          </span>
        </div>
        <div className="bc-product-stage bc-grid" data-view={view}>
          <span className="bc-stage-type" aria-hidden="true">
            KODETTO
          </span>
          <figure className="bc-device bc-device-desktop">
            <figcaption>
              <span className="bc-window-dots" aria-hidden="true">
                •••
              </span>
              <span>{copy.publicSite}</span>
            </figcaption>
            <div className="bc-desktop-viewport">
              <img
                src={desktop}
                width={1100}
                height={2750}
                alt={copy.desktopAlt}
                loading="lazy"
              />
            </div>
          </figure>
          <figure className="bc-device bc-device-mobile">
            <figcaption>{copy.mobile}</figcaption>
            <div className="bc-mobile-viewport">
              <img
                src={mobile}
                width={520}
                height={3643}
                alt={copy.mobileAlt}
                loading="lazy"
              />
            </div>
          </figure>
          <div
            className="bc-view-picker"
            role="group"
            aria-label={copy.chooseView}
          >
            <button
              type="button"
              aria-pressed={view === 'desktop'}
              onClick={() => setView('desktop')}
            >
              {copy.desktop}
            </button>
            <button
              type="button"
              aria-pressed={view === 'mobile'}
              onClick={() => setView('mobile')}
            >
              {copy.mobile}
            </button>
          </div>
        </div>
        <div className="bc-capture-caption bc-grid">
          <span>{copy.captureNote}</span>
          <span>↳ Kodetto.Ai / Web</span>
        </div>
        <div className="bc-project-details bc-grid">
          <div className="bc-project-context">
            <img
              className="bc-kodetto-logo"
              src={logo}
              width={870}
              height={277}
              alt="Kodetto.Ai"
              loading="lazy"
            />
            <p>{copy.projectDescription}</p>
            <Link className="bc-case-link" to="/proyectos/kodetto-ai">
              {copy.projectLink}
              <PipeArrow direction="up" />
            </Link>
            <span className="bc-case-note">{copy.caseNote}</span>
          </div>
          <dl className="bc-project-credits">
            <div>
              <dt>{copy.participation}</dt>
              <dd>{copy.projectRole}</dd>
            </div>
            <div>
              <dt>{copy.technologies}</dt>
              <dd>
                React · TypeScript
                <br />
                Tailwind CSS · Vite
              </dd>
            </div>
          </dl>
        </div>
      </article>
    </section>
  );
}
