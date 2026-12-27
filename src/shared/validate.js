import { COUNTRIES, FORMS, OTHER, UNDER_AGE } from './options.js'

const MAX_TEXT = 100
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export const UNDER_AGE_MESSAGE = 'Procognito is only open to people aged 18 and above.'

/** Returns the E.164 number (+237...) or null when the input is not plausible. */
export function toE164(countryCode, input) {
  const country = COUNTRIES.find((c) => c.code === countryCode)
  if (!country || typeof input !== 'string' || !/^[\d\s().-]+$/.test(input)) return null
  let digits = input.replace(/\D/g, '')
  if (!country.keepZero) digits = digits.replace(/^0+/, '')
  // US and Canadian numbers are often typed with the leading 1.
  if (country.dial === '1') digits = digits.replace(/^1(?=\d{10}$)/, '')
  const full = country.dial + digits
  return digits.length >= 7 && full.length <= 15 ? `+${full}` : null
}

/**
 * Validates raw form values. `values[name]` holds the choice and `values[name + '_other']`
 * the free text used when the choice is "Other".
 * Returns { errors, data }, where data is ready to insert.
 */
export function validateForm(type, values = {}) {
  const errors = {}
  const data = {}
  const text = (key) => (typeof values[key] === 'string' ? values[key].trim() : '')

  for (const field of FORMS[type].fields) {
    let value = text(field.name)
    if (field.options && value && !field.options.includes(value)) value = ''
    if (value === OTHER && field.otherLabel) value = text(`${field.name}_other`)

    if (!value) {
      if (!field.optional) errors[field.name] = 'This field is required.'
      data[field.name] = null
      continue
    }
    if (value.length > MAX_TEXT) errors[field.name] = `Keep it under ${MAX_TEXT} characters.`
    else if (field.type === 'email' && !EMAIL.test(value)) errors[field.name] = 'Enter a valid email.'
    else if (value === UNDER_AGE) errors[field.name] = UNDER_AGE_MESSAGE
    data[field.name] = value
  }

  const phone = toE164(values.country, values.phone)
  if (!phone) errors.phone = 'Enter a valid WhatsApp number.'
  if (values.consent !== true) errors.consent = 'Please accept to continue.'
  data.phone = phone
  data.country = values.country

  return { errors, data }
}
