import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import small from '@/assets/images/pipe-640.webp';
import medium from '@/assets/images/pipe-1100.webp';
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
      <div className="contact-portrait">
        <img
          src={small}
          srcSet={`${small} 640w, ${medium} 1100w`}
          sizes="(max-width: 860px) 80vw, 40vw"
          width="1820"
          height="1945"
          loading="lazy"
          alt=""
        />
      </div>
    </section>
  );
}
