import { useLanguage } from '../i18n/index.jsx'
// Original illustration: a phone showing a Status ad, surrounded by the "growth" clouds it creates.
import { Banknote, Eye, Megaphone } from 'lucide-react'

const PHOTO = 'https://images.unsplash.com/photo-1680878903102-92692799ef36?w=500&q=70&auto=format&fit=crop'

export default function HeroArt() {
  const { t } = useLanguage()
  return (
    <div className="hero-art" aria-hidden="true">
      <span className="cloud c1" />
      <span className="cloud c2" />
      <span className="cloud c3" />
      <span className="cloud c4" />
      <div className="phone">
        <div className="phone-bars"><i /><i /><i /></div>
        <img src={PHOTO} alt="" />
        <div className="phone-caption">{t('New offer · 24h Status')}</div>
      </div>
      <div className="bubble b1"><Eye size={20} /> {t('Views')}</div>
      <div className="bubble b2"><Banknote size={20} /> {t('You get paid')}</div>
      <div className="bubble b3"><Megaphone size={20} /> {t('Brand reach')}</div>
    </div>
  )
}
