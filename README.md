# Procognito waiting list

Landing page and two waiting lists (`/waitlist/business`, `/waitlist/earn`) with WhatsApp number verification.

React (Vite) · Vercel Functions · Supabase

## Run it locally

1. `npm install`
2. Create a Supabase project, open **SQL Editor**, paste `supabase/schema.sql` and run it.
3. Copy `.env.example` to `.env` and fill it in. Keep `VERIFY_PROVIDER=console` to test without paying.
4. `npm run dev`. With the console provider, the verification code is printed in this terminal.

`npm test` runs the validation tests.

## Real WhatsApp codes

1. Create an account at [verifyway.com](https://verifyway.com), top up (minimum $10) and create an API key.
2. Set `VERIFY_PROVIDER=verifyway` and `VERIFYWAY_API_KEY`.
3. Send a code to your own number before going live.

`otpdev` ([otp.dev](https://otp.dev)) is also supported as a fallback. To add another provider, add one entry in
`api/_lib/providers.js`.

## Bot protection

1. In Cloudflare (free, no domain needed), open **Turnstile** and add a widget in **Managed** mode.
2. Add your live hostname (`your-project.vercel.app`) to the widget.
3. Set `VITE_TURNSTILE_SITE_KEY` and `TURNSTILE_SECRET_KEY` locally and in Vercel, then redeploy.

Real codes are not sent without the secret key. Codes are also limited per phone number (`OTP_PHONE_LIMIT`) and in
total (`OTP_DAILY_LIMIT`). If abuse gets through, set `OTP_IP_LIMIT`.

## Deploy to Vercel

1. Push this folder to GitHub and import it in Vercel (the Vite preset is detected).
2. Add every variable from `.env.example` under **Settings > Environment Variables**.
3. Deploy. The `console` provider is refused in production.

## Where things are

| Path | What |
| --- | --- |
| `src/shared/options.js` | Form questions and choices. Used by both the UI and the API |
| `src/pages`, `src/components` | Pages and UI |
| `api/` | `send-code` and `register` functions |
| `supabase/schema.sql` | Tables, rate limits and code checking |

If you add a form field, add it in `options.js` **and** as a column in Supabase.

## Languages

English and French. The site follows the browser language, visitors can switch in the header, and a link ending in
`?lang=fr` opens in French. French text lives in `src/i18n/fr.js`, keyed by the English text: if you edit an English
sentence, update its key there. Answers are stored in English; the `language` column records which one they used.

Sign-ups are in the Supabase **Table Editor**: `waitlist_businesses` and `waitlist_users`.
