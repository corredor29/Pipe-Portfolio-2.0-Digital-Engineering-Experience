import { useTranslation } from 'react-i18next';
import { ResumeLink } from '@/features/resume';
import { contact } from '../contact.data';
import { ContactForm } from './ContactForm';
import '@/styles/pages.css';
interface ContactSectionProps {
  heading: 'h1' | 'h2';
  accessKey: string;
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
      <div>
        <Heading id="contact-title" tabIndex={-1}>
          {t('heading')}
        </Heading>
        <p>{t('subheading')}</p>
        <p>
          <a href={`mailto:${contact.email}`}>{contact.email}</a>
        </p>
        <div className="contact-links">
          <ResumeLink />
          <a href={contact.linkedin} rel="noreferrer" target="_blank">
            LinkedIn
          </a>
          <a href={contact.github} rel="noreferrer" target="_blank">
            GitHub
          </a>
        </div>
      </div>
      <ContactForm accessKey={accessKey} />
    </section>
  );
}
