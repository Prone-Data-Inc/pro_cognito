import { FORMS } from '../src/shared/options.js'
import { toLanguage } from '../src/i18n/languages.js'
import { validateForm } from '../src/shared/validate.js'
import { db, hash, post } from './_lib/server.js'

const UNIQUE_VIOLATION = '23505'

export default post(async (req, res) => {
  const { type, values, code, lang } = req.body || {}
  if (!Object.hasOwn(FORMS, type)) return res.status(400).json({ error: 'Unknown form.' })

  const { errors, data } = validateForm(type, values)
  if (Object.keys(errors).length) return res.status(400).json({ error: 'Please check the form.', errors })
  if (!/^\d{6}$/.test(code)) return res.status(400).json({ error: 'Enter the 6-digit code.' })

  const supabase = db()
  const { data: valid, error: otpError } = await supabase.rpc('verify_otp', {
    p_phone: data.phone,
    p_code_hash: hash(data.phone + code),
  })
  if (otpError) throw otpError
  if (!valid) return res.status(400).json({ error: 'Wrong or expired code.' })

  const { error } = await supabase.from(FORMS[type].table).insert({ ...data, language: toLanguage(lang) })
  if (error && error.code !== UNIQUE_VIOLATION) throw error

  // A code works once. Attempts are maxed rather than deleted so rate limits still count it.
  const { error: consumeError } = await supabase.from('otp_codes').update({ attempts: 5 }).eq('phone', data.phone)
  if (consumeError) console.error(consumeError)

  res.status(200).json({ alreadyRegistered: Boolean(error) })
})
