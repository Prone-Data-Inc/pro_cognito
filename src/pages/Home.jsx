import { useLanguage } from '../i18n/index.jsx'
import { Link } from 'react-router-dom'
import { BadgeCheck, CircleDollarSign, ClipboardList, Megaphone, Share2, Smartphone } from 'lucide-react'
import HeroArt from '../components/HeroArt.jsx'

const photo = (id) => `https://images.unsplash.com/${id}?w=800&q=70&auto=format&fit=crop`

const AUDIENCES = [
  {
    image: photo('photo-1668875438804-5f472c3bf565'),
    title: 'For businesses',
    text: 'Put your product in front of people through someone they already know and trust.',
    cta: 'Advertise with us',
    to: '/waitlist/business',
  },
  {
    image: photo('photo-1744880034743-7d75853080ea'),
    title: 'For people',
    text: 'Make money from your WhatsApp Status. Accept an offer, post it, get paid.',
    cta: 'Start earning',
    to: '/waitlist/earn',
  },
]

const STEPS = [
  [ClipboardList, 'A business posts an offer', 'With its image or video, budget and duration.'],
  [BadgeCheck, 'You accept it', 'Choose the offers that fit you and your contacts.'],
  [Share2, 'Post it on your Status', 'Keep it up for 24 hours or more, as the offer says.'],
  [CircleDollarSign, 'Get paid', 'Once the ad period is completed, you earn your share.'],
]

const REASONS = [
  ['red', 'Ads shared by', 'Real people', 'Not banners people scroll past. Your message arrives from a friend, a classmate or a colleague.'],
  ['blue', 'Built for', 'African brands', 'From the market stall to the growing company: reach customers on the app they already open every day.'],
  ['green', 'Earn with', 'Just a phone', 'No followers, no studio, no influencer title. Your WhatsApp Status is enough.'],
  ['dark', 'Offers that are', 'Clear upfront', 'You see the content and how long it stays up before you accept anything.'],
]

const FAQ = [
  ['When will Procognito launch?', 'We are preparing it now. People on the waiting list are contacted first.'],
  ['How much can I earn?', 'You earn a share of the budget of each offer you complete. Amounts depend on the offer, so we do not promise a fixed income.'],
  ['Do I pay to join the waiting list?', 'No. Joining is free, and we will never ask you for money or a password to reserve your place.'],
  ['Why do you verify my number?', 'Procognito runs on WhatsApp Status, so we need to know the number is real and belongs to you.'],
]

export default function Home() {
  const { t } = useLanguage()
  return (
    <>
      <section className="hero">
        <div className="hero-copy">
          <h1>{t('The platform that turns WhatsApp Status into advertising')}</h1>
          <p>{t('African brands reach real customers. People get paid for sharing. Simple as a Status.')}</p>
          <div className="actions">
            <Link className="btn" to="/waitlist/business">{t('I have a business')}</Link>
            <Link className="btn btn-light" to="/waitlist/earn">{t('I want to earn')}</Link>
          </div>
        </div>
        <HeroArt />
        <svg className="wave" viewBox="0 0 1440 80" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 50 C 240 0, 480 90, 760 45 S 1220 10, 1440 45 V80 H0Z" fill="#fff" />
        </svg>
      </section>

      <section className="section center">
        <h2>{t('About Procognito')}</h2>
        <p className="lead">
          {t('Procognito is an advertising platform for African brands. Businesses post offers, people share them on their WhatsApp Status, and everyone wins when the campaign is done.')}
        </p>
        <div className="cards">
          {AUDIENCES.map((a) => (
            <article className="card" key={a.title}>
              <img src={a.image} alt="" loading="lazy" />
              <h3>{t(a.title)}</h3>
              <p>{t(a.text)}</p>
              <Link className="btn btn-green" to={a.to}>{t(a.cta)}</Link>
            </article>
          ))}
        </div>
      </section>

      <section className="section center" id="how">
        <h2>{t('How it works')}</h2>
        <ol className="steps">
          {STEPS.map(([Icon, title, text]) => (
            <li key={title}>
              <span className="circle"><Icon size={46} strokeWidth={1.3} /></span>
              <h3>{t(title)}</h3>
              <p>{t(text)}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="section center" id="why">
        <h2>{t('Why choose us?')}</h2>
        <div className="reasons">
          {REASONS.map(([color, small, big, text], i) => (
            <article className={`reason ${color}`} key={big}>
              <h3><small>{t(small)}</small>{t(big)}</h3>
              <p>{t(text)}</p>
              {i % 2 ? <Smartphone aria-hidden="true" /> : <Megaphone aria-hidden="true" />}
            </article>
          ))}
        </div>
      </section>

      <section className="section center">
        <div className="outline-box">
          <h2>{t('Join the waiting list')}</h2>
          <p>{t('Do you sell a product or a service? Do your contacts watch your Status?')}</p>
          <p><strong>{t('Reserve your place now and be contacted first at launch. No commitment.')}</strong></p>
          <div className="actions">
            <Link className="btn" to="/waitlist/business">{t('For my business')}</Link>
            <Link className="btn btn-green" to="/waitlist/earn">{t('To earn money')}</Link>
          </div>
        </div>
      </section>

      <section className="section center faq">
        <h2>{t('Questions')}</h2>
        {FAQ.map(([question, answer]) => (
          <details key={question}>
            <summary>{t(question)}</summary>
            <p>{t(answer)}</p>
          </details>
        ))}
      </section>
    </>
  )
}
