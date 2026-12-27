import { createContext, useCallback, useContext, useEffect, useState } from 'react'
import fr from './fr.js'
import { LANGUAGES, pickLanguage } from './languages.js'

const DICTIONARIES = { fr }
const STORAGE_KEY = 'chosen-lang'
const LanguageContext = createContext(null)

function save(code) {
  try {
    localStorage.setItem(STORAGE_KEY, code)
  } catch {
    // Storage can be blocked; the choice then lasts for this visit only.
  }
}

// A shared link (?lang=fr) wins, then a language the visitor picked before, then the phone's languages.
// Only deliberate choices are saved, so changing the phone language still changes the site.
function initialLanguage() {
  const fromLink = new URLSearchParams(window.location.search).get('lang')
  if (LANGUAGES.includes(fromLink)) save(fromLink)

  let saved
  try {
    saved = localStorage.getItem(STORAGE_KEY)
  } catch {
    // See save.
  }
  return pickLanguage([fromLink, saved, ...(navigator.languages || [navigator.language])])
}

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(initialLanguage)

  const t = useCallback(
    (text) => {
      const dictionary = DICTIONARIES[lang]
      if (!dictionary || !text) return text
      if (import.meta.env.DEV && !(text in dictionary)) console.warn(`Missing ${lang} translation: ${text}`)
      return dictionary[text] ?? text
    },
    [lang],
  )

  useEffect(() => {
    document.documentElement.lang = lang
    document.title = t('Procognito | WhatsApp Status advertising for African brands')
  }, [lang, t])

  const choose = (code) => {
    setLang(code)
    save(code)
  }

  return <LanguageContext.Provider value={{ lang, setLang: choose, t }}>{children}</LanguageContext.Provider>
}

export const useLanguage = () => useContext(LanguageContext)
