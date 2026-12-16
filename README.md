# Mike Gotfryd

Personal website for Mike Gotfryd, in Birmingham, Alabama. Open source is published as CornerstoneCode on GitHub. The site is not a company site while consulting is switched off.

## Consulting switch

`siteConfig.consultingEnabled` in `lib/site-config.ts` is the one switch for the consulting practice. It is `false`.

While it is false, the public site is this showcase. These routes stay in the repo and are omitted from the static export, navigation, footer, sitemap, structured data, and llms.txt:

- `/connect`
- `/ai`
- `/modernize`
- `/build`
- `/lead`
- `/services`
- `/offers`
- `/birmingham-software-consulting`

`npm run build` prerenders those routes as not-found pages, then deletes them from `out/` while the flag is false, so the published site does not include them.

Set `consultingEnabled` to `true` and rebuild to restore the consulting site, including its navigation, pages, and calls to action.

## Develop

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Edit

- Practice copy: `lib/services.ts`
- Starter-offer prices: `lib/offers.ts` (`SHOW_PRICES`, and a `TODO(Mike): confirm price` on each fee)
- Consulting switch: `lib/site-config.ts` (`siteConfig.consultingEnabled`)
- Site URL and contact address: `lib/site.ts` (`SITE_URL` is `https://cornerstonecode.github.io`, and the inbox is `CONTACT_EMAIL`)
- Open source spotlight: `app/open-source/heypocket-sync/page.tsx` and `lib/open-source.ts`

## Contact form

The brief form runs in the browser. It checks the name, email, and what you need, then posts with `fetch` to the FormSubmit AJAX endpoint `https://formsubmit.co/ajax/` plus `CONTACT_EMAIL` in `lib/site.ts`. The JSON body includes `_subject`, `_template` (`table`), `_captcha` (`false`, so the static page does not leave for reCAPTCHA), `_replyto`, and an empty `_honey` honeypot.

Success and failure show inline, in an `aria-live` region. If the post fails, the same brief is offered as a mailto link. A filled `_honey` field and a three-second minimum wait block empty bot submits.

FormSubmit emails `CONTACT_EMAIL` a one-time activation message on the first real submission. Until that message is confirmed, later submissions are not delivered.

## Publish

Pushes to `main` run `.github/workflows/deploy-pages.yml`. That workflow builds the static export and deploys the `out` directory to GitHub Pages at https://cornerstonecode.github.io/.
