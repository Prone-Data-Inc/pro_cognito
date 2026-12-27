import { useLanguage } from '../i18n/index.jsx'
import { OTHER } from '../shared/options.js'

export default function Field({ field, values, errors, onChange }) {
  const { t } = useLanguage()
  const { name, label, type, options, optional, otherLabel, placeholder, autoComplete } = field
  const value = values[name] || ''
  const errorId = errors[name] ? `${name}-error` : undefined
  const set = (e) => onChange(e.target.name, e.target.value)

  let control
  if (type === 'choice') {
    control = (
      <div className="chips">
        {options.map((option) => (
          <label key={option} className={value === option ? 'chip selected' : 'chip'}>
            <input type="radio" name={name} value={option} checked={value === option} onChange={set} />
            {t(option)}
          </label>
        ))}
      </div>
    )
  } else if (type === 'select') {
    control = (
      <select name={name} value={value} onChange={set} aria-label={t(label)} aria-describedby={errorId}>
        <option value="">{t('Select…')}</option>
        {options.map((option) => <option key={option} value={option}>{t(option)}</option>)}
      </select>
    )
  } else {
    control = (
      <input type={type} name={name} value={value} onChange={set} maxLength={100} placeholder={t(placeholder)}
        autoComplete={autoComplete} aria-label={t(label)} aria-describedby={errorId} />
    )
  }

  return (
    <fieldset className="field">
      <legend>{t(label)} {optional && <em>{t('(optional)')}</em>}</legend>
      {control}
      {value === OTHER && otherLabel && (
        <input type="text" name={`${name}_other`} value={values[`${name}_other`] || ''} onChange={set}
          maxLength={100} placeholder={t(otherLabel)} aria-label={t(otherLabel)} autoFocus />
      )}
      {errors[name] && <p className="error" id={errorId}>{t(errors[name])}</p>}
    </fieldset>
  )
}
