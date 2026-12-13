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
- Site URL and contact address: `lib/site.ts` (`SITE_URL` is `https://cornerstonecode.github.io`, and the inbox is `CONTACT_EMAIL`)
- Open source spotlight: `app/open-source/heypocket-sync/page.tsx` and `lib/open-source.ts`

## Contact form

The brief form runs in the browser. It checks the name, email, and what you need, then opens the visitor's email app with the brief addressed to `CONTACT_EMAIL` in `lib/site.ts`.

If the email app does not open, the form shows the same brief as a mailto link. A honeypot field and a three-second minimum wait block empty bot submits.

## Publish

Pushes to `main` run `.github/workflows/deploy-pages.yml`. That workflow builds the static export and deploys the `out` directory to GitHub Pages at https://cornerstonecode.github.io/.
