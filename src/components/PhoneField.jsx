import { useLanguage } from '../i18n/index.jsx'
import { COUNTRIES } from '../shared/options.js'

export default function PhoneField({ values, error, onChange }) {
  const { lang, t } = useLanguage()
  const regions = new Intl.DisplayNames([lang], { type: 'region' })
  const countries = COUNTRIES
    .map((c) => ({ ...c, label: lang === 'en' ? c.name : regions.of(c.code) }))
    .sort((a, b) => a.label.localeCompare(b.label, lang))
  return (
    <fieldset className="field">
      <legend>{t('WhatsApp number')}</legend>
      <div className="phone-input">
        <select value={values.country} onChange={(e) => onChange('country', e.target.value)} aria-label={t('Country')}>
          {[[true, 'Africa'], [false, 'Outside Africa']].map(([inAfrica, group]) => (
            <optgroup key={group} label={t(group)}>
              {countries.filter((c) => c.inAfrica === inAfrica).map((c) => (
                <option key={c.code} value={c.code}>{c.label} (+{c.dial})</option>
              ))}
            </optgroup>
          ))}
        </select>
        <input type="tel" inputMode="tel" autoComplete="tel-national" value={values.phone || ''} maxLength={20}
          onChange={(e) => onChange('phone', e.target.value)} placeholder={t('Number')} aria-label={t('WhatsApp number')} />
      </div>
      {error ? <p className="error">{t(error)}</p> : <p className="hint">{t('We will send a verification code to this number on WhatsApp.')}</p>}
    </fieldset>
  )
}
