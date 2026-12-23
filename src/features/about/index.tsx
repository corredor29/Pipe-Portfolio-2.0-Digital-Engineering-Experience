import { useTranslation } from 'react-i18next';
/** Los mismos datos que se ven en la portada, escritos seguidos. */
export function AboutIntroduction() {
  const { t } = useTranslation('stage');
  return (
    <div className="about-lead">
      {(['sistema', 'kodetto', 'ciudad', 'idiomas'] as const).map((fact) => (
        <p key={fact}>{t(`facts.${fact}`)}</p>
      ))}
    </div>
  );
}
