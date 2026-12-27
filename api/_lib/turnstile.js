const VERIFY_URL = 'https://challenges.cloudflare.com/turnstile/v0/siteverify'

/** Asks Cloudflare whether the token from the form's bot check is genuine. Each token works once. */
export async function isHuman(token) {
  const secret = process.env.TURNSTILE_SECRET_KEY
  if (!secret) {
    // Skipping the check is only acceptable while codes are free (local testing).
    if ((process.env.VERIFY_PROVIDER || 'console') === 'console') return true
    throw new Error('TURNSTILE_SECRET_KEY is required when real codes are sent')
  }
  if (typeof token !== 'string' || !token || token.length > 2048) return false

  const response = await fetch(VERIFY_URL, {
    method: 'POST',
    body: new URLSearchParams({ secret, response: token }),
    signal: AbortSignal.timeout(8000),
  })
  if (!response.ok) throw new Error(`Turnstile error ${response.status}`)
  return (await response.json()).success === true
}
