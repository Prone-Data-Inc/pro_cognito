import { useEffect, useMemo, useRef, useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { localizedCountries, searchCountries } from '../shared/countries.js'
import { useLanguage } from '../i18n/index.jsx'

export default function CountrySelect({ value, onChange }) {
  const { lang, t } = useLanguage()
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [active, setActive] = useState(0)
  const button = useRef(null)
  const list = useRef(null)

  const countries = useMemo(() => localizedCountries(lang), [lang])
  const results = searchCountries(countries, query)
  const selected = countries.find((c) => c.code === value)

  useEffect(() => {
    if (open) list.current.querySelector('[data-active="true"]')?.scrollIntoView({ block: 'nearest' })
  }, [open, active, query])

  const show = () => {
    setQuery('')
    setActive(Math.max(0, countries.findIndex((c) => c.code === value)))
    setOpen(true)
  }

  const close = () => {
    setOpen(false)
    button.current.focus()
  }

  const choose = (country) => {
    onChange(country.code)
    close()
  }

  const onKeyDown = (e) => {
    if (e.key === 'Escape') close()
    else if (e.key === 'ArrowDown') setActive(Math.min(active + 1, results.length - 1))
    else if (e.key === 'ArrowUp') setActive(Math.max(active - 1, 0))
    else if (e.key === 'Enter') {
      if (results[active]) choose(results[active])
    } else return
    e.preventDefault() // Enter must pick a country, not send the form.
  }

  return (
    <div className="country">
      <button type="button" ref={button} className="country-button" onClick={() => (open ? close() : show())}
        aria-haspopup="listbox" aria-expanded={open} aria-label={`${t('Country')}: ${selected.label} (+${selected.dial})`}>
        <span>{selected.label} (+{selected.dial})</span>
        <ChevronDown size={18} />
      </button>

      {open && (
        <div className="country-panel" onBlur={(e) => !e.currentTarget.parentNode.contains(e.relatedTarget) && setOpen(false)}>
          <input type="search" value={query} autoFocus placeholder={t('Search a country or code')} onKeyDown={onKeyDown}
            onChange={(e) => { setQuery(e.target.value); setActive(0) }}
            role="combobox" aria-expanded="true" aria-controls="country-list" aria-autocomplete="list"
            aria-activedescendant={results[active] ? `country-${results[active].code}` : undefined}
            aria-label={t('Search a country or code')} />
          {/* Keeping focus in the search box stops the list closing before a tap registers. */}
          <ul id="country-list" role="listbox" ref={list} onMouseDown={(e) => e.preventDefault()}>
            {results.map((c, i) => (
              <li key={c.code} id={`country-${c.code}`} role="option" aria-selected={c.code === value}
                data-active={i === active} onClick={() => choose(c)}>
                {!query && c.inAfrica !== results[i - 1]?.inAfrica && (
                  <small>{t(c.inAfrica ? 'Africa' : 'Outside Africa')}</small>
                )}
                <span>{c.label}<em>+{c.dial}</em></span>
              </li>
            ))}
          </ul>
          {!results.length && <p className="country-empty">{t('No country found.')}</p>}
        </div>
      )}
    </div>
  )
}
