import CountrySelect from './CountrySelect.jsx'
import { useLanguage } from '../i18n/index.jsx'

export default function PhoneField({ values, error, onChange }) {
  const { t } = useLanguage()

  return (
    <fieldset className="field">
      <legend>{t('WhatsApp number')}</legend>
      <div className="phone-input">
        <CountrySelect value={values.country} onChange={(code) => onChange('country', code)} />
        <input type="tel" inputMode="tel" autoComplete="tel-national" value={values.phone || ''} maxLength={20}
          onChange={(e) => onChange('phone', e.target.value)} placeholder={t('Number')} aria-label={t('WhatsApp number')} />
      </div>
      {error ? <p className="error">{t(error)}</p> : <p className="hint">{t('We will send a verification code to this number on WhatsApp.')}</p>}
    </fieldset>
  )
}
