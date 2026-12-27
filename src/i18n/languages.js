export const LANGUAGES = ['en', 'fr']
export const DEFAULT_LANGUAGE = 'en'
export const toLanguage = (value) => (LANGUAGES.includes(value) ? value : DEFAULT_LANGUAGE)

/** First supported language in order of preference. Accepts tags such as "fr-CM". */
export const pickLanguage = (preferences) =>
  toLanguage(preferences.map((tag) => tag?.slice(0, 2).toLowerCase()).find((code) => LANGUAGES.includes(code)))
