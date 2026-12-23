import { LoaderCircle } from 'lucide-react';
import { useTranslation } from 'react-i18next';
export function Spinner() {
  const { t } = useTranslation();
  return (
    <span role="status" className="spinner">
      <LoaderCircle aria-hidden="true" className="spin" />
      {t('loading')}
    </span>
  );
}
