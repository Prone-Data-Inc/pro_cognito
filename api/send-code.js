import { randomInt } from 'node:crypto'
import { toLanguage } from '../src/i18n/languages.js'
import { toE164 } from '../src/shared/validate.js'
import { db, hash, post } from './_lib/server.js'
import { ipKey } from './_lib/ip.js'
import { isHuman } from './_lib/turnstile.js'
import { sendCode } from './_lib/providers.js'

const NOT_HUMAN = 'The security check failed. Please try again.'

const REFUSALS = {
  registered: 'This number is already on the waiting list.',
  cooldown: 'Please wait a minute before asking for another code.',
  phone_limit: 'Too many codes for this number today. Try again tomorrow.',
  ip_limit: 'Too many requests from your connection. Try again tomorrow.',
  daily_limit: 'We are very busy today. Please try again tomorrow.',
}

/** Codes allowed per 24h. */
const NO_LIMIT = 1_000_000
const limit = (name, fallback) => Number(process.env[name]) || fallback

export default post(async (req, res) => {
  const phone = toE164(req.body?.country, req.body?.phone)
  if (!phone) return res.status(400).json({ error: 'Enter a valid WhatsApp number.' })

  if (!(await isHuman(req.body.token))) return res.status(403).json({ error: NOT_HUMAN })

  // Vercel sets x-forwarded-for itself, so visitors cannot spoof it there.
  const ip = ipKey(String(req.headers['x-forwarded-for'] || req.socket.remoteAddress).split(',')[0])
  const code = String(randomInt(0, 1_000_000)).padStart(6, '0')

  const { data: status, error } = await db().rpc('request_otp', {
    p_phone: phone,
    p_ip_hash: hash(ip),
    p_code_hash: hash(phone + code),
    p_phone_limit: limit('OTP_PHONE_LIMIT', 4),
    // Off unless set: a whole neighbourhood can share one IP address on mobile networks.
    p_ip_limit: limit('OTP_IP_LIMIT', NO_LIMIT),
    p_daily_limit: limit('OTP_DAILY_LIMIT', 200),
  })
  if (error) throw error
  if (status !== 'ok') return res.status(status === 'registered' ? 409 : 429).json({ error: REFUSALS[status] })

  await sendCode(phone, code, toLanguage(req.body.lang))
  res.status(200).json({ phone })
})
