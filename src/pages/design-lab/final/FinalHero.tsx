import { useRef, useState } from 'react';
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'motion/react';
import { PipeArrow } from '../evolution/PipeArrow';
import { MagneticLink } from '../evolution/MagneticLink';
import { useMediaQuery } from './useMediaQuery';
import { media } from './media';
import type { FinalCopy } from './content';
const ease = [0.22, 1, 0.36, 1] as const;
export function FinalHero({
  copy,
  essential,
  onEssential,
}: {
  copy: FinalCopy;
  essential: boolean;
  onEssential: () => void;
}) {
  const reduced = useReducedMotion();
  const fine = useMediaQuery('(hover:hover) and (pointer:fine)');
  const ref = useRef<HTMLElement>(null);
  const [ready, setReady] = useState(false);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], [0, -16]);
  return (
    <section
      className="fs-hero"
      id="bc-hero"
      data-bc-section
      ref={ref}
      tabIndex={-1}
      data-ready={reduced || ready ? 'true' : 'false'}
    >
      <div className="fs-intro bc-grid">
        <div className="fs-name">
          <span>Felipe Corredor</span>
          <strong>Full Stack Developer</strong>
        </div>
        <p>{copy.intro}</p>
        <span className="fs-edition">
          PIPE / BEYOND CODE
          <br />
          Final Signature
        </span>
      </div>
      <div className="fs-art bc-grid">
        <h1 className="fs-title" aria-label="Beyond Code">
          {['BEYOND', 'CODE.'].map((word, index) => (
            <span className={`fs-line fs-line-${index}`} key={word}>
              <motion.span
                aria-hidden="true"
                initial={reduced ? false : { y: '105%' }}
                animate={{ y: '0%' }}
                transition={{ duration: 0.8, delay: 0.08 + index * 0.12, ease }}
              >
                {word}
              </motion.span>
            </span>
          ))}
        </h1>
        <figure className="fs-portrait">
          <div className="fs-print-plane" aria-hidden="true" />
          <motion.div
            className="fs-portrait-motion"
            style={{ y: !reduced && fine && !essential ? y : 0 }}
            initial={reduced ? false : { clipPath: 'inset(100% 0 0 0)' }}
            animate={{ clipPath: 'inset(0% 0 0 0)' }}
            transition={{ duration: 0.9, delay: 0.18, ease }}
            onAnimationComplete={() => setReady(true)}
          >
            <div className="fs-photo-treatment">
              <img
                src={media.portrait.src}
                srcSet={media.portrait.set}
                sizes="(max-width:672px) 65vw, (max-width:1088px) 48vw, 38vw"
                width={1200}
                height={1600}
                alt={copy.photoAlt}
                fetchPriority="high"
                decoding="async"
              />
            </div>
          </motion.div>
          <figcaption>{copy.heroCredit}</figcaption>
        </figure>
        <motion.div
          className="fs-title fs-outline"
          aria-hidden="true"
          initial={reduced ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.5 }}
        >
          <span className="fs-line fs-line-0">
            <span>BEYOND</span>
          </span>
          <span className="fs-line fs-line-1">
            <span>CODE.</span>
          </span>
        </motion.div>
        <span className="fs-register" aria-hidden="true">
          +
        </span>
      </div>
      <div className="fs-hero-actions bc-grid">
        <p className="fs-philosophy">{copy.philosophy}</p>
        <div className="fs-actions">
          <MagneticLink href="#bc-work" className="fs-primary">
            <span>{copy.heroLink}</span>
            <PipeArrow />
          </MagneticLink>
          <a
            className="fs-resume"
            href="/documents/HojaDeVida_FelipeCorredor.pdf"
            download
          >
            {copy.cvShort}
            <PipeArrow direction="up" />
          </a>
        </div>
        <a href="#bc-work" className="fs-scroll">
          <span>{copy.scroll}</span>
          <span className="fs-scroll-track" aria-hidden="true">
            <span />
          </span>
        </a>
      </div>
      <button
        type="button"
        className="fs-motion-control"
        onClick={onEssential}
        aria-pressed={essential || !!reduced}
        disabled={!!reduced}
      >
        {essential || reduced ? copy.motionOff : copy.motionOn}
      </button>
    </section>
  );
}
