import { Link } from 'react-router';
import { useTranslation } from 'react-i18next';
export function HomeIntroduction() {
  const { t } = useTranslation('home');
  return (
    <>
      <p>{t('intro')}</p>
      <Link className="text-link" to="/proyectos">
        {t('viewProjects')}
      </Link>
    </>
  );
}

export { HomeSignature } from './components/HomeSignature';
export { HomeStage } from './stage/HomeStage';
