import { useLanguage } from '../i18n/index.jsx'
import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import Logo from './Logo.jsx'
import { LANGUAGES } from '../i18n/languages.js'

const LINKS = [
  ['/#how', 'How it works'],
  ['/#why', 'Why Procognito'],
  ['/waitlist/business', 'For businesses'],
  ['/waitlist/earn', 'Earn money'],
]

export default function Header() {
  const [open, setOpen] = useState(false)
  const location = useLocation()
  const { lang, setLang, t } = useLanguage()
  useEffect(() => setOpen(false), [location])

  return (
    <header className="header">
      <Logo />
      <button className="burger" onClick={() => setOpen(!open)} aria-expanded={open} aria-label={t('Menu')}>
        {open ? <X /> : <Menu />}
      </button>
      <nav className={open ? 'nav open' : 'nav'}>
        {LINKS.map(([to, label]) => (
          <Link key={to} to={to}>{t(label)}</Link>
        ))}
        <div className="lang">
          {LANGUAGES.map((code) => (
            <button key={code} type="button" lang={code} aria-pressed={lang === code} onClick={() => setLang(code)}>
              {code.toUpperCase()}
            </button>
          ))}
        </div>
      </nav>
    </header>
  )
}
