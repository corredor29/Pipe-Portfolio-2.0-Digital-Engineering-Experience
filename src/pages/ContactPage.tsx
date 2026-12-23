import { useTranslation } from 'react-i18next';
import { ContactSection } from '@/features/contact';
import { env } from '@/app/config/env.config';
import { Page } from './Page';
export default function ContactPage() {
  const { t } = useTranslation('contact');
  return (
    <Page bare title={t('title')}>
      <ContactSection heading="h1" accessKey={env.web3formsAccessKey} />
    </Page>
  );
}
