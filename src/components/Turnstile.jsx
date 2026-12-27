import { useEffect, useRef } from 'react'

const SCRIPT_URL = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit'
let loading

function loadTurnstile() {
  loading ||= new Promise((resolve, reject) => {
    const script = document.createElement('script')
    script.src = SCRIPT_URL
    script.async = true
    script.onload = () => resolve(window.turnstile)
    script.onerror = () => {
      loading = undefined
      script.remove()
      reject(new Error('Turnstile failed to load'))
    }
    document.head.appendChild(script)
  })
  return loading
}

/** Cloudflare bot check. Stays invisible unless Cloudflare wants the visitor to tick a box. */
export default function Turnstile({ siteKey, language, onToken, onError }) {
  const box = useRef(null)

  useEffect(() => {
    let widget
    let cancelled = false
    loadTurnstile()
      .then((turnstile) => {
        if (cancelled) return
        widget = turnstile.render(box.current, {
          sitekey: siteKey,
          language,
          appearance: 'interaction-only',
          callback: onToken,
          'expired-callback': () => onToken(''),
          'error-callback': () => {
            onToken('')
            onError()
          },
        })
      })
      .catch(() => !cancelled && onError())

    return () => {
      cancelled = true
      if (widget) window.turnstile.remove(widget)
    }
  }, [siteKey, language, onToken, onError])

  return <div className="turnstile" ref={box} />
}
