import { useTranslation } from 'react-i18next';
export function AboutIntroduction() {
  const { t } = useTranslation('about');
  return <p>{t('bio')}</p>;
}
