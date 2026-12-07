import { useTranslation } from 'react-i18next';
import { ContactForm, contact } from '@/features/contact';
import { env } from '@/app/config/env.config';
import { Page } from './Page';
export default function ContactPage() {
  const { t } = useTranslation('contact');
  return (
    <Page title={t('title')}>
      <p>
        <a href={`mailto:${contact.email}`}>{contact.email}</a>
      </p>
      <p>
        <a href={contact.linkedin} rel="noreferrer" target="_blank">
          LinkedIn
        </a>
      </p>
      <ContactForm accessKey={env.web3formsAccessKey} />
    </Page>
  );
}
