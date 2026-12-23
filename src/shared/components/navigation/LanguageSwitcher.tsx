import { useTranslation } from 'react-i18next';
export function LanguageSwitcher() {
  const { t, i18n } = useTranslation('navigation');
  return (
    <div className="pipe-language" role="group" aria-label={t('language')}>
      {(['es', 'en'] as const).map((language) => (
        <button
          key={language}
          type="button"
          lang={language}
          // Incluye lo que se ve, para poder pedirlo por voz.
          aria-label={language === 'es' ? 'ES, español' : 'EN, English'}
          aria-pressed={i18n.resolvedLanguage === language}
          onClick={() => void i18n.changeLanguage(language)}
        >
          {language.toUpperCase()}
        </button>
      ))}
    </div>
  );
}
