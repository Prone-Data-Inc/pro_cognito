import { useLanguage } from '../i18n/index.jsx'
import { Link } from 'react-router-dom'
import Logo from './Logo.jsx'

export default function Footer() {
  const { t } = useLanguage()
  return (
    <footer>
      <div className="footer-main">
        <Logo />
        <p>{t('WhatsApp Status advertising for African brands, powered by real people.')}</p>
        <p className="footer-note">
          {t('Procognito is an independent service and is not affiliated with or endorsed by WhatsApp or Meta.')}
        </p>
      </div>
      <div className="footer-bar">
        <Link to="/waitlist/business">{t('For businesses')}</Link>
        <Link to="/waitlist/earn">{t('Earn money')}</Link>
        <Link to="/privacy">{t('Privacy policy')}</Link>
        <span>© {new Date().getFullYear()} Procognito</span>
      </div>
    </footer>
  )
}
