import { COUNTRIES } from './options.js'

const plain = (text) => text.normalize('NFD').replace(/\p{Diacritic}/gu, '').replace(/’/g, "'").toLowerCase()

/** Countries named in the visitor's language: Africa first, each group in alphabetical order. */
export function localizedCountries(lang) {
  const regions = new Intl.DisplayNames([lang], { type: 'region' })
  return COUNTRIES.map((c) => ({ ...c, label: lang === 'en' ? c.name : regions.of(c.code) })).sort(
    (a, b) => b.inAfrica - a.inAfrica || a.label.localeCompare(b.label, lang),
  )
}

/** Matches a dial code ("237", "+33") or part of a name, ignoring accents. Names starting with it come first. */
export function searchCountries(countries, query) {
  const needle = plain(query.trim())
  if (!needle) return countries

  if (/^\+?\d+$/.test(needle)) {
    const digits = needle.replace('+', '')
    return countries.filter((c) => c.dial.startsWith(digits))
  }

  const names = (c) => [plain(c.label), plain(c.name)]
  const starts = (c) => names(c).some((name) => name.startsWith(needle))
  return countries
    .filter((c) => names(c).some((name) => name.includes(needle)))
    .sort((a, b) => starts(b) - starts(a))
}
