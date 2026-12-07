import { useRef, useState } from 'react';
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'motion/react';
import portrait from '@/assets/images/felipe-glasses-cutout-hero.png';
import { PipeArrow } from './PipeArrow';
import { MagneticLink } from './MagneticLink';
import type { Variant, Copy } from './content';
const ease = [0.22, 1, 0.36, 1] as const;
export function BeyondHero({
  variant,
  copy,
}: {
  variant: Variant;
  copy: Copy;
}) {
  const reduced = useReducedMotion();
  const hero = useRef<HTMLElement>(null);
  const [paused, setPaused] = useState(false);
  const [deepInk, setDeepInk] = useState(false);
  const [aligned, setAligned] = useState(false);
  const [ready, setReady] = useState(false);
  const { scrollYProgress } = useScroll({
    target: hero,
    offset: ['start start', 'end start'],
  });
  const photoY = useTransform(scrollYProgress, [0, 1], [0, -24]);
  const mask = { hidden: { y: '110%' }, show: { y: '0%' } };
  return (
    <section
      ref={hero}
      id="bc-hero"
      data-bc-section
      tabIndex={-1}
      className={`bc-hero bc-${variant} ${aligned ? 'is-aligned' : ''} ${deepInk ? 'is-deep-ink' : ''}`}
      data-ready={reduced || ready ? 'true' : 'false'}
    >
      <div className="bc-hero-meta bc-grid">
        <span>Beyond Code / By Pipe</span>
        <span>
          {variant === 'signature'
            ? 'A.1 / Editorial Signature'
            : variant === 'cinematic'
              ? 'A.2 / Cinematic Editorial'
              : 'A.3 / Experimental Signature'}
        </span>
      </div>
      <div className="bc-composition bc-grid">
        <h1 className="bc-title" aria-label="Beyond Code">
          {['BEYOND', 'CODE.'].map((word, index) => (
            <span
              className={`bc-word-clip bc-word-${index}`}
              key={word}
              aria-hidden="true"
            >
              <motion.span
                initial={reduced ? false : 'hidden'}
                animate="show"
                variants={mask}
                transition={{
                  duration: variant === 'cinematic' ? 1.05 : 0.8,
                  delay: 0.12 + index * 0.14,
                  ease,
                }}
                className="bc-word"
              >
                {word.split('').map((letter, letterIndex) => (
                  <span
                    key={`${letter}-${letterIndex}`}
                    className={`bc-glyph bc-glyph-${letter.toLowerCase()}`}
                  >
                    {letter}
                  </span>
                ))}
              </motion.span>
            </span>
          ))}
        </h1>
        <figure className="bc-portrait">
          <motion.div
            className="bc-portrait-reveal"
            initial={reduced ? false : { clipPath: 'inset(100% 0 0 0)' }}
            animate={{ clipPath: 'inset(0% 0 0 0)' }}
            transition={{ duration: 1, delay: 0.25, ease }}
          >
            <motion.img
              src={portrait}
              alt={copy.photoAlt}
              width={1200}
              height={1600}
              fetchPriority="high"
              style={{
                y: variant === 'cinematic' && !reduced && !paused ? photoY : 0,
              }}
            />
          </motion.div>
          <figcaption>{copy.heroPhoto}</figcaption>
        </figure>
        <motion.div
          className="bc-front-type"
          aria-hidden="true"
          initial={reduced ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.5 }}
        >
          <span className="bc-word-clip bc-word-0">
            <span className="bc-word">BEYOND</span>
          </span>
          <span className="bc-word-clip bc-word-1">
            <span className="bc-word">CODE.</span>
          </span>
        </motion.div>
        <span className="bc-print-mark" aria-hidden="true">
          <span />
          <span />
        </span>
      </div>
      <motion.div
        className="bc-hero-footer bc-grid"
        initial={reduced ? false : { opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.85, ease }}
        onAnimationComplete={() => setReady(true)}
      >
        <div className="bc-identity">
          <span>Felipe Corredor</span>
          <strong>{copy.role}</strong>
          <div className="bc-treatment">
            {variant === 'signature' ? (
              <button
                type="button"
                aria-label={copy.treatment}
                aria-pressed={deepInk}
                onClick={() => setDeepInk(!deepInk)}
              >
                <span className="bc-ink-dot" aria-hidden="true" />
                {deepInk ? copy.treatmentInk : copy.treatmentSoft}
              </button>
            ) : variant === 'cinematic' ? (
              <button
                type="button"
                aria-pressed={paused}
                disabled={!!reduced}
                onClick={() => setPaused(!paused)}
              >
                {reduced
                  ? copy.motionNote
                  : paused
                    ? copy.resumeMotion
                    : copy.pause}
                <span aria-hidden="true">{paused ? '↗' : 'Ⅱ'}</span>
              </button>
            ) : (
              <button
                type="button"
                aria-pressed={aligned}
                onClick={() => setAligned(!aligned)}
              >
                <span aria-hidden="true">⊞</span>
                {aligned ? copy.free : copy.align}
              </button>
            )}
          </div>
        </div>
        <div className="bc-introduction">
          <p>{copy.heroLead}</p>
          <span>{copy.heroIntro}</span>
        </div>
        <MagneticLink href="#bc-work" className="bc-hero-cta">
          <span>{copy.heroLink}</span>
          <PipeArrow />
        </MagneticLink>
      </motion.div>
    </section>
  );
}
