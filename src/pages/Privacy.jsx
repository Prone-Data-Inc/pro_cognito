import { useLanguage } from '../i18n/index.jsx'
const CONTACT = import.meta.env.VITE_CONTACT_EMAIL

export default function Privacy() {
  const { t } = useLanguage()
  return (
    <section className="section prose">
      <h1>{t('Privacy policy')}</h1>
      <h2>{t('What we collect')}</h2>
      <p>{t('The details you enter on a waiting list form (such as your name or business name, WhatsApp number, city, chosen language and the answers about your profile). To limit abuse we also keep a scrambled form of your IP address next to each verification request; these records are cleared after about 24 hours.')}</p>
      <h2>{t('Why we use it')}</h2>
      <p>{t('To verify your number, choose early participants and contact you about Procognito. We do not sell your data.')}</p>
      <h2>{t('Who processes it')}</h2>
      <p>{t('Our hosting provider (Vercel), our database provider (Supabase), our WhatsApp message provider and Cloudflare, which checks that forms are not sent by bots.')}</p>
      <h2>{t('How long we keep it')}</h2>
      <p>{t('Until the waiting list is no longer needed, or until you ask us to delete it.')}</p>
      <h2>{t('Your rights')}</h2>
      <p>
        {t('You can ask to see, correct or delete your details at any time')}
        {CONTACT ? <> {t('by writing to')} <a href={`mailto:${CONTACT}`}>{CONTACT}</a></> : null}.
      </p>
    </section>
  )
}
