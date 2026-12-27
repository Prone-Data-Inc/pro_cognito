import { useLanguage } from '../i18n/index.jsx'
import { useEffect, useState } from 'react'

const COOLDOWN_SECONDS = 60

export default function CodeStep({ phone, busy, error, onSubmit, onResend, onBack }) {
  const { t } = useLanguage()
  const [code, setCode] = useState('')
  const [wait, setWait] = useState(COOLDOWN_SECONDS)

  useEffect(() => {
    if (!wait) return undefined
    const timer = setTimeout(() => setWait(wait - 1), 1000)
    return () => clearTimeout(timer)
  }, [wait])

  const submit = (e) => {
    e.preventDefault()
    onSubmit(code)
  }

  const resend = async () => {
    if (await onResend()) setWait(COOLDOWN_SECONDS)
  }

  return (
    <form className="form" onSubmit={submit}>
      <h2>{t('Check your WhatsApp')}</h2>
      <p>{t('Enter the 6-digit code we sent to')} <strong>{phone}</strong>.</p>
      <input className="code" inputMode="numeric" autoComplete="one-time-code" maxLength={6} value={code} autoFocus
        onChange={(e) => setCode(e.target.value.replace(/\D/g, ''))} aria-label={t('Verification code')} />
      {error && <p className="error" role="alert">{t(error)}</p>}
      <button className="btn" disabled={busy || code.length !== 6}>{t(busy ? 'Please wait…' : 'Confirm my place')}</button>
      <div className="links">
        <button type="button" onClick={resend} disabled={busy || wait > 0}>{wait ? `${t('Resend in')} ${wait} s` : t('Resend code')}</button>
        <button type="button" onClick={onBack}>{t('Change number')}</button>
      </div>
    </form>
  )
}
