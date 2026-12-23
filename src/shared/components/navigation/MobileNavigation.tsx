import { resumePath } from '@/shared/config/resume';
import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { PipeLogo } from '../branding/PipeLogo';
import { PipeArrow } from '../branding/PipeArrow';
import { LanguageSwitcher } from './LanguageSwitcher';
import { navigationItems, NavigationLink } from './NavigationLink';
export function MobileNavigation() {
  const { t } = useTranslation('navigation');
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const restoreFocus = useRef(true);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    const previous = root.style.overflow;
    root.style.overflow = 'hidden';
    return () => {
      root.style.overflow = previous;
    };
  }, [open]);
  function close(navigate = false) {
    restoreFocus.current = !navigate;
    dialog.current?.close();
    setOpen(false);
  }
  return (
    <>
      <button
        ref={trigger}
        className="pipe-menu-trigger"
        type="button"
        aria-label={t('menu')}
        aria-expanded={open}
        aria-controls="pipe-mobile-menu"
        onClick={() => {
          restoreFocus.current = true;
          dialog.current?.showModal();
          closeButton.current?.focus({ preventScroll: true });
          setOpen(true);
        }}
      >
        <span>{t('menuShort')}</span>
        <span aria-hidden="true">+</span>
      </button>
      <dialog
        ref={dialog}
        id="pipe-mobile-menu"
        className="pipe-menu"
        aria-label={t('label')}
        onClose={() => {
          setOpen(false);
          if (restoreFocus.current) trigger.current?.focus();
        }}
        onKeyDown={(event) => {
          if (event.key !== 'Tab') return;
          const controls = Array.from(
            event.currentTarget.querySelectorAll<HTMLElement>(
              'a[href],button:not([disabled])',
            ),
          ).filter((e) => e.getClientRects().length > 0);
          const first = controls[0];
          const last = controls.at(-1);
          if (event.shiftKey && document.activeElement === first) {
            event.preventDefault();
            last?.focus();
          } else if (!event.shiftKey && document.activeElement === last) {
            event.preventDefault();
            first?.focus();
          }
        }}
      >
        <div className="pipe-menu-header">
          <PipeLogo onSelect={() => close(true)} />
          <button
            ref={closeButton}
            type="button"
            autoFocus
            onClick={() => close()}
            aria-label={t('close')}
          >
            {t('close')}
            <span aria-hidden="true">×</span>
          </button>
        </div>
        <p className="pipe-menu-identity">
          Felipe Corredor
          <br />
          Full Stack Developer
        </p>
        <nav aria-label={t('label')}>
          {navigationItems.map((item, index) => (
            <NavigationLink
              key={item.key}
              item={item}
              index={index}
              onSelect={() => close(true)}
            />
          ))}
        </nav>
        <div className="pipe-menu-footer">
          <LanguageSwitcher />
          <a href={resumePath} download>
            {t('resume')}
            <PipeArrow />
          </a>
        </div>
        <div className="pipe-menu-professional">
          <a
            href="https://github.com/corredor29"
            target="_blank"
            rel="noreferrer"
          >
            GitHub
            <PipeArrow direction="up" />
          </a>
          <a href="mailto:corredorsilvafelipe8@gmail.com">
            Email
            <PipeArrow direction="up" />
          </a>
        </div>
        <p className="pipe-menu-signature">Beyond Code. By Pipe.</p>
      </dialog>
    </>
  );
}
