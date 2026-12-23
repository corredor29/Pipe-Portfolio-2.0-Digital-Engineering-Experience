import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { PipeMark, PipeArrow } from './PipeArrow';
import type { Copy, Language } from './content';
export function AuthorNav({
  copy,
  language,
  onLanguage,
  items,
}: {
  copy: Copy;
  language: Language;
  onLanguage: (language: Language) => void;
  items?: readonly { id: string; label: string }[];
}) {
  const reduced = useReducedMotion();
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('bc-hero');
  const fullNavigation = !!items;
  useEffect(() => {
    if (fullNavigation) {
      let frame = 0;
      const sections = Array.from(
        document.querySelectorAll<HTMLElement>('[data-bc-section]'),
      );
      function update() {
        frame = 0;
        const atEnd =
          window.scrollY + window.innerHeight >=
          document.documentElement.scrollHeight - 2;
        const requested = sections.find(
          (section) => `#${section.id}` === window.location.hash,
        );
        const requestedVisible =
          requested &&
          requested.getBoundingClientRect().top < window.innerHeight &&
          requested.getBoundingClientRect().bottom > 0;
        const section = atEnd
          ? requestedVisible
            ? requested
            : sections.at(-1)
          : ([...sections]
              .reverse()
              .find((section) => section.getBoundingClientRect().top <= 200) ??
            sections[0]);
        if (section) setActive(section.id);
      }
      function schedule() {
        if (!frame) frame = requestAnimationFrame(update);
      }
      update();
      window.addEventListener('scroll', schedule, { passive: true });
      window.addEventListener('resize', schedule, { passive: true });
      window.addEventListener('hashchange', schedule);
      return () => {
        cancelAnimationFrame(frame);
        window.removeEventListener('scroll', schedule);
        window.removeEventListener('resize', schedule);
        window.removeEventListener('hashchange', schedule);
      };
    }
    let observer: IntersectionObserver | undefined;
    function observe() {
      observer?.disconnect();
      const line = Math.min(200, window.innerHeight - 2);
      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries)
            if (entry.isIntersecting) setActive(entry.target.id);
        },
        {
          rootMargin: `-${line}px 0px -${Math.max(0, window.innerHeight - line - 2)}px 0px`,
        },
      );
      document
        .querySelectorAll('[data-bc-section]')
        .forEach((section) => observer?.observe(section));
    }
    observe();
    window.addEventListener('resize', observe, { passive: true });
    return () => {
      observer?.disconnect();
      window.removeEventListener('resize', observe);
    };
  }, [fullNavigation]);
  const links = items ?? [
    { id: 'bc-work', label: copy.work },
    { id: 'bc-about', label: copy.about },
    { id: 'bc-contact', label: copy.contact },
  ];
  function close() {
    dialog.current?.close();
  }
  const languages = (
    <div className="bc-language" role="group" aria-label={copy.language}>
      {(['es', 'en'] as const).map((lang) => (
        <button
          type="button"
          key={lang}
          lang={lang}
          aria-label={lang === 'es' ? 'Español' : 'English'}
          aria-pressed={language === lang}
          onClick={() => onLanguage(lang)}
        >
          {lang.toUpperCase()}
        </button>
      ))}
    </div>
  );
  return (
    <>
      <motion.header
        className="bc-nav bc-grid"
        data-active={active}
        initial={reduced ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.35 }}
      >
        <a
          className="bc-wordmark"
          href="#bc-hero"
          aria-label="Pipe / Beyond Code"
        >
          pipe
          <PipeMark />
        </a>
        <div className="bc-nav-identity">
          <span>Felipe Corredor</span>
          <span>{copy.role}</span>
        </div>
        <nav className="bc-desktop-nav" aria-label={copy.navigation}>
          {links.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              aria-current={active === link.id ? 'location' : undefined}
            >
              <span>{link.label}</span>
              <span className="bc-nav-indicator" aria-hidden="true" />
            </a>
          ))}
        </nav>
        <div className="bc-nav-tools">
          {languages}
          <a
            href="/documents/HojaDeVida_FelipeCorredor.pdf"
            download
            className="bc-cv"
            aria-label={copy.resume}
          >
            CV
            <PipeArrow />
          </a>
          <button
            type="button"
            className="bc-menu-trigger"
            aria-expanded={open}
            aria-controls="bc-mobile-menu"
            aria-label={copy.menu}
            onClick={() => {
              dialog.current?.showModal();
              setOpen(true);
            }}
          >
            <span>{language === 'es' ? 'Menú' : 'Menu'}</span>
            <span className="bc-menu-glyph" aria-hidden="true">
              +
            </span>
          </button>
        </div>
      </motion.header>
      <dialog
        ref={dialog}
        id="bc-mobile-menu"
        className="bc-menu"
        aria-label={copy.navigation}
        onClose={() => setOpen(false)}
        onKeyDown={(event) => {
          if (event.key !== 'Tab') return;
          const controls = Array.from(
            event.currentTarget.querySelectorAll<HTMLElement>(
              'a[href], button:not([disabled]), [tabindex="0"]',
            ),
          ).filter((element) => element.getClientRects().length > 0);
          const first = controls[0];
          const last = controls.at(-1);
          if (
            event.shiftKey &&
            (document.activeElement === first ||
              document.activeElement === event.currentTarget)
          ) {
            event.preventDefault();
            last?.focus();
          } else if (
            !event.shiftKey &&
            (document.activeElement === last ||
              document.activeElement === event.currentTarget)
          ) {
            event.preventDefault();
            first?.focus();
          }
        }}
      >
        <div className="bc-menu-header">
          <a href="#bc-hero" className="bc-wordmark" onClick={close}>
            pipe
            <PipeMark />
          </a>
          <button
            type="button"
            onClick={close}
            autoFocus
            aria-label={copy.close}
          >
            {copy.close}
            <span aria-hidden="true">×</span>
          </button>
        </div>
        <p className="bc-menu-identity">
          Felipe Corredor
          <br />
          {copy.role}
        </p>
        <nav aria-label={copy.navigation}>
          {links.map((link, index) => (
            <a key={link.id} href={`#${link.id}`} onClick={close}>
              <span className="bc-menu-index" aria-hidden="true">
                0{index + 1}
              </span>
              <span>{link.label}</span>
              <PipeArrow direction="up" />
            </a>
          ))}
        </nav>
        <div className="bc-menu-footer">
          {languages}
          <a href="/documents/HojaDeVida_FelipeCorredor.pdf" download>
            {copy.resume}
            <PipeArrow />
          </a>
        </div>
        <p className="bc-menu-signature">Beyond Code. By Pipe.</p>
      </dialog>
    </>
  );
}
