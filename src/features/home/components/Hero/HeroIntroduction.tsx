import { useTranslation } from 'react-i18next';
export function HeroIntroduction() {
  const { t } = useTranslation('signature');
  return (
    <div className="fs-intro bc-grid">
      <div className="fs-name">
        <span>Felipe Corredor</span>
        <strong>Full Stack Developer</strong>
      </div>
      <p>{t('intro')}</p>
      <span className="fs-edition">
        PIPE / BEYOND CODE
        <br />
        Felipe Corredor
      </span>
    </div>
  );
}
