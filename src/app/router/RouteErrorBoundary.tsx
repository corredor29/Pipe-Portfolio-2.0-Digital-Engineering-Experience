import { isRouteErrorResponse, useRouteError, Link } from 'react-router';
import { useTranslation } from 'react-i18next';
export function RouteErrorBoundary() {
  const error = useRouteError();
  const { t } = useTranslation();
  return (
    <main className="container section">
      <h1>
        {isRouteErrorResponse(error) && error.status === 404
          ? t('notFound')
          : t('error')}
      </h1>
      <Link to="/">{t('backHome')}</Link>
    </main>
  );
}
