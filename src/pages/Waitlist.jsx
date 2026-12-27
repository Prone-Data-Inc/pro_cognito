import { useLanguage } from '../i18n/index.jsx'
import { useCallback, useState } from 'react'
import { Link } from 'react-router-dom'
import { CircleCheck } from 'lucide-react'
import Field from '../components/Field.jsx'
import PhoneField from '../components/PhoneField.jsx'
import CodeStep from '../components/CodeStep.jsx'
import Turnstile from '../components/Turnstile.jsx'
import { FORMS } from '../shared/options.js'
import { validateForm } from '../shared/validate.js'
import { postJson } from '../api.js'

// Public key. Without it (local testing) no bot check is shown.
const SITE_KEY = import.meta.env.VITE_TURNSTILE_SITE_KEY

const COPY = {
  business: {
    title: 'Grow your business on WhatsApp Status',
    intro: 'Tell us about your business. We are giving businesses priority: you will be among the first we contact at launch.',
    points: ['Reach customers through people they trust', 'Choose a budget that suits your size', 'Free to join, no commitment'],
    consent: 'I agree that Procognito stores these details and contacts me on WhatsApp about the platform.',
  },
  earn: {
    title: 'Make money from your WhatsApp Status',
    intro: 'With Procognito you earn just by posting offers on your W Status. The details below help us select you and contact you first when the platform opens.',
    points: ['Accept the offers you like', 'Post them on your Status', 'Get paid when the ad period is completed'],
    consent: 'I am 18 or older and agree that Procognito stores these details and contacts me on WhatsApp about the platform.',
  },
}

export default function Waitlist({ type }) {
  const copy = COPY[type]
  const { lang, t } = useLanguage()
  const [values, setValues] = useState({ country: 'CM', consent: false })
  const [errors, setErrors] = useState({})
  const [step, setStep] = useState('form') // form -> code -> done
  const [phone, setPhone] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [alreadyRegistered, setAlreadyRegistered] = useState(false)
  const [token, setToken] = useState('')
  const [attempt, setAttempt] = useState(0) // bumping it gives a fresh bot check
  const checkFailed = useCallback(() => setError('The security check could not load. Refresh the page and try again.'), [])

  const change = (name, value) => {
    setValues((current) => ({ ...current, [name]: value }))
    setErrors(({ [name.replace(/_other$/, '')]: _, ...rest }) => rest)
  }

  /** Runs a request with shared busy/error handling. Resolves to true on success. */
  const run = async (task) => {
    setBusy(true)
    setError('')
    try {
      await task()
      return true
    } catch (e) {
      setError(e.message)
      return false
    } finally {
      setBusy(false)
    }
  }

  const sendCode = () =>
    run(async () => {
      if (SITE_KEY && !token) throw new Error('The security check is still running. Try again in a moment.')
      try {
        const result = await postJson('/api/send-code', { country: values.country, phone: values.phone, lang, token })
        setPhone(result.phone)
        setStep('code')
      } finally {
        // A token works only once.
        setToken('')
        setAttempt((n) => n + 1)
      }
    })

  const submitForm = (e) => {
    e.preventDefault()
    const result = validateForm(type, values)
    setErrors(result.errors)
    if (!Object.keys(result.errors).length) sendCode()
    else setError('Please complete the fields marked above.')
  }

  const confirm = (code) =>
    run(async () => {
      const result = await postJson('/api/register', { type, values, code, lang })
      setAlreadyRegistered(result.alreadyRegistered)
      setStep('done')
      window.scrollTo(0, 0)
    })

  return (
    <div className="waitlist">
      <aside className="waitlist-intro">
        <h1>{t(copy.title)}</h1>
        <p>{t(copy.intro)}</p>
        <ul>
          {copy.points.map((point) => (
            <li key={point}><CircleCheck size={20} />{t(point)}</li>
          ))}
        </ul>
      </aside>

      <div className="panel">
        {step === 'form' && (
          <form className="form" onSubmit={submitForm} noValidate>
            <h2>{t('Join the waiting list')}</h2>
            {FORMS[type].fields.map((field) => (
              <Field key={field.name} field={field} values={values} errors={errors} onChange={change} />
            ))}
            <PhoneField values={values} error={errors.phone} onChange={change} />
            <label className="consent">
              <input type="checkbox" checked={values.consent} onChange={(e) => change('consent', e.target.checked)} />
              <span>{t(copy.consent)} <Link to="/privacy" target="_blank">{t('Privacy policy')}</Link></span>
            </label>
            {errors.consent && <p className="error">{t(errors.consent)}</p>}
            {error && <p className="error" role="alert">{t(error)}</p>}
            <button className="btn" disabled={busy}>{t(busy ? 'Sending…' : 'Send my code on WhatsApp')}</button>
          </form>
        )}

        {step === 'code' && (
          <CodeStep phone={phone} busy={busy} error={error} onSubmit={confirm} onResend={sendCode}
            onBack={() => { setError(''); setStep('form') }} />
        )}

        {SITE_KEY && step !== 'done' && (
          <Turnstile key={attempt} siteKey={SITE_KEY} language={lang} onToken={setToken} onError={checkFailed} />
        )}

        {step === 'done' && (
          <div className="form done">
            <CircleCheck size={72} strokeWidth={1.3} />
            <h2>{t(alreadyRegistered ? 'You are already on the list' : 'You are on the list!')}</h2>
            <p>{t('We will contact you on WhatsApp at')} <strong>{phone}</strong> {t('when Procognito opens.')}</p>
            <Link className="btn" to="/">{t('Back to home')}</Link>
          </div>
        )}
      </div>
    </div>
  )
}
