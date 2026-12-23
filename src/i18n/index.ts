import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
const modules = import.meta.glob<Record<string, unknown>>(
  './locales/*/*.json',
  { eager: true, import: 'default' },
);
const resources: Record<string, Record<string, Record<string, unknown>>> = {};
for (const [path, value] of Object.entries(modules)) {
  const [, language, namespace] =
    path.match(/locales\/(es|en)\/(.+)\.json$/) || [];
  if (language && namespace) (resources[language] ??= {})[namespace] = value;
}
let initialLanguage = 'es';
try {
  if (localStorage.getItem('portfolio-language') === 'en')
    initialLanguage = 'en';
} catch {
  /* Storage may be unavailable. */
}
function syncLanguage(language: string) {
  document.documentElement.lang = language;
  try {
    localStorage.setItem('portfolio-language', language);
  } catch {
    /* Preference still works in memory. */
  }
}
i18n.on('languageChanged', syncLanguage);
void i18n.use(initReactI18next).init({
  resources,
  lng: initialLanguage,
  fallbackLng: 'es',
  supportedLngs: ['es', 'en'],
  defaultNS: 'common',
  interpolation: { escapeValue: false },
  initAsync: false,
});
syncLanguage(initialLanguage);
export default i18n;
