import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import clean from '@/assets/images/pipe-clean.webp';
import hog from '@/assets/images/shoulder-hog.webp';
import { afterLoader } from '@/shared/lib/loader';
import { ResumeLink } from '@/features/resume';
import { contact } from '../contact.data';
import { ContactForm } from './ContactForm';
import '@/styles/pages.css';
import './contact.css';
interface ContactSectionProps {
  heading: 'h1' | 'h2';
  accessKey: string;
}
function CopyEmail() {
  const { t } = useTranslation('contact');
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      onClick={() => {
        // Sin permiso para copiar, el correo sigue a la vista y con su enlace.
        navigator.clipboard?.writeText(contact.email).then(
          () => setCopied(true),
          () => setCopied(false),
        );
      }}
    >
      <span role="status">{copied ? t('copied') : t('copy')}</span>
    </button>
  );
}
export function ContactSection({
  heading: Heading,
  accessKey,
}: ContactSectionProps) {
  const { t } = useTranslation('contact');
  const portrait = useRef<HTMLDivElement>(null);
  // El erizo espera en su tubo y vuelve al hombro cuando el retrato se ve.
  const [back, setBack] = useState(false);
  useEffect(() => {
    const el = portrait.current;
    if (!el) return;
    const watch = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        setBack(true);
        watch.disconnect();
      },
      { threshold: 0.45 },
    );
    // Con la pantalla de carga encima, el regreso no se vería.
    const cancel = afterLoader(() => watch.observe(el));
    return () => {
      cancel();
      watch.disconnect();
    };
  }, []);
  return (
    <section
      id="contacto"
      className="contact-section"
      tabIndex={-1}
      aria-labelledby="contact-title"
    >
      <Heading id="contact-title" tabIndex={-1}>
        {t('heading')}
      </Heading>
      <div className="contact-main">
        <ContactForm accessKey={accessKey} />
        <div className="contact-direct">
          <a href={`mailto:${contact.email}`}>{contact.email}</a>
          <div className="contact-links">
            <CopyEmail />
            <ResumeLink />
            <a href={contact.linkedin} rel="noreferrer" target="_blank">
              LinkedIn
            </a>
            <a href={contact.github} rel="noreferrer" target="_blank">
              GitHub
            </a>
          </div>
        </div>
      </div>
      <div className="contact-portrait" ref={portrait} data-back={back}>
        <img src={clean} width="1100" height="1176" loading="lazy" alt="" />
        <img
          className="hog"
          src={hog}
          width="262"
          height="262"
          loading="lazy"
          alt=""
        />
        <i className="hog-pipe" aria-hidden="true" />
      </div>
    </section>
  );
}
