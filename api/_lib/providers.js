// To add another WhatsApp aggregator, add one entry here and set VERIFY_PROVIDER to its key.
import { env } from './server.js'

async function request(url, headers, body) {
  const response = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json', ...headers },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(8000),
  })
  if (!response.ok) throw new Error(`Provider error ${response.status}: ${await response.text()}`)
}

const providers = {
  // Local testing only: a live site must never pretend to have sent a message.
  console: async (phone, code) => {
    if (process.env.VERCEL_ENV === 'production') throw new Error('VERIFY_PROVIDER=console is not allowed in production')
    console.log(`\n[verification] code for ${phone}: ${code}\n`)
  },

  verifyway: (phone, code, lang) =>
    request(
      'https://api.verifyway.com/api/v1',
      { Authorization: `Bearer ${env('VERIFYWAY_API_KEY')}` },
      { recipient: phone, type: 'otp', channel: 'whatsapp', fallback: 'no', code, lang },
    ),

  otpdev: (phone, code) =>
    request(
      'https://api.otp.dev/v1/verifications',
      { 'X-OTP-Key': env('OTPDEV_API_KEY') },
      { data: { channel: 'whatsapp', phone: phone.slice(1), code } },
    ),
}

export function sendCode(phone, code, lang) {
  const send = providers[process.env.VERIFY_PROVIDER || 'console']
  if (!send) throw new Error(`Unknown VERIFY_PROVIDER: ${process.env.VERIFY_PROVIDER}`)
  return send(phone, code, lang)
}
