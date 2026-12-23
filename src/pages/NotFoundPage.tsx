import { Link } from 'react-router';
import { useTranslation } from 'react-i18next';
import { Page } from './Page';
export default function NotFoundPage() {
  const { t } = useTranslation();
  return (
    <Page title={t('notFound')} noindex>
      <p>404</p>
      <Link to="/">{t('backHome')}</Link>
    </Page>
  );
}
