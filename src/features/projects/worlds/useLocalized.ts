import { useTranslation } from 'react-i18next';
import type { Localized } from '@/shared/types/content';
/** Devuelve la versión del idioma activo. */
export function useLocalized() {
  const { i18n } = useTranslation();
  const language = i18n.resolvedLanguage === 'en' ? 'en' : 'es';
  return <T>(value: Localized<T>): T => value[language];
}
