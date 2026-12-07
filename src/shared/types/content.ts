export type Language = 'es' | 'en';
export type Localized<T = string> = Record<Language, T>;
export function languageOf(language: string): Language {
  return language.startsWith('en') ? 'en' : 'es';
}
