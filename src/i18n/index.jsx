import { createContext, useCallback, useContext, useEffect, useState } from 'react'
import fr from './fr.js'
import { LANGUAGES } from './languages.js'

const DICTIONARIES = { fr }
const STORAGE_KEY = 'lang'
const LanguageContext = createContext(null)

// A shared link (?lang=fr) wins, then the visitor's earlier choice, then the browser language.
function initialLanguage() {
  const candidates = [new URLSearchParams(window.location.search).get('lang')]
  try {
    candidates.push(localStorage.getItem(STORAGE_KEY))
  } catch {
    // Storage can be blocked; the choice then lasts for this visit only.
  }
  candidates.push(navigator.language?.slice(0, 2))
  return candidates.find((code) => LANGUAGES.includes(code)) || 'en'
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
    try {
      localStorage.setItem(STORAGE_KEY, lang)
    } catch {
      // See initialLanguage.
    }
  }, [lang, t])

  return <LanguageContext.Provider value={{ lang, setLang, t }}>{children}</LanguageContext.Provider>
}

export const useLanguage = () => useContext(LanguageContext)
