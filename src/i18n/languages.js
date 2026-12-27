export const LANGUAGES = ['en', 'fr']
export const DEFAULT_LANGUAGE = 'en'
export const toLanguage = (value) => (LANGUAGES.includes(value) ? value : DEFAULT_LANGUAGE)
