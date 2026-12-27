import { useLanguage } from '../i18n/index.jsx'
import { Link } from 'react-router-dom'

export default function Logo() {
  const { t } = useLanguage()
  return (
    <Link to="/" className="logo" aria-label={t('Procognito home')}>
      <span>pro</span>
      <span>cognito</span>
    </Link>
  )
}
