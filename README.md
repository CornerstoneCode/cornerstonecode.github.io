# CornerstoneCode

Marketing site for CornerstoneCode, the software consultancy of Mike Gotfryd in Birmingham, Alabama.

## Develop

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Edit

- Practice copy: `lib/services.ts`
- Starter-offer prices: `lib/offers.ts` (`SHOW_PRICES`, and a `TODO(Mike): confirm price` on each fee)
- Site URL and contact address: `lib/site.ts` (the domain is still a TODO; the inbox is `CONTACT_EMAIL`)
- Open source spotlight: `app/open-source/heypocket-sync/page.tsx` and `lib/open-source.ts`

## Contact form

The brief form sends through [Resend](https://resend.com).

1. Create a free Resend account with mike.gotfryd@icloud.com.
2. Until a domain is verified, send from `CornerstoneCode <onboarding@resend.dev>`. Resend only delivers to the account owner's address until then.
3. Create an API key. Copy `.env.example` to `.env.local` for local sends. In the Vercel project, add `RESEND_API_KEY` for Production and Preview.

`CONTACT_TO` defaults to `CONTACT_EMAIL`. `CONTACT_FROM` defaults to `CornerstoneCode <onboarding@resend.dev>`.

If `RESEND_API_KEY` is missing, or Resend rejects the message, the form shows a mailto link with the brief filled in.

A honeypot field and a three-second minimum wait block empty bot submits. There is no shared rate limit: Vercel function memory is not shared across instances, so a limit that holds would need a store such as Redis.
