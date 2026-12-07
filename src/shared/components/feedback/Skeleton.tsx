import { useTranslation } from 'react-i18next';
export function Skeleton() {
  const { t } = useTranslation();
  return <div className="skeleton" role="status" aria-label={t('loading')} />;
}
