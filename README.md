# Tech Navira Website

Bilingual (English + हिन्दी) website for Tech Navira — a new technology company building practical tools that make business work simpler.

- **Live:** [https://navirraa.vercel.app](https://navirraa.vercel.app)
- **Repository:** [https://github.com/yashuyogesh11-beep/navirraa](https://github.com/yashuyogesh11-beep/navirraa)

Production uses the environment variable `NEXT_PUBLIC_SITE_URL=https://navirraa.vercel.app` (set in Vercel) so canonical URLs and sitemap entries match the live domain. The optional `ENQUIRY_WEBHOOK_URL` can be added in Vercel to deliver contact enquiries to a monitored destination; without it, enquiries are not stored and the API returns a clear unavailable error with direct email/WhatsApp fallbacks.

## Stack

- Next.js 16 (App Router, Turbopack), React 19, TypeScript (strict)
- Tailwind CSS 4 with a custom token layer in `src/app/globals.css`
- Framer Motion for restrained reveal/hover interactions
- `next/font`: Inter, Inter Tight, Noto Sans Devanagari

## Run locally

```powershell
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Every page load (including a refresh) shows a small language chooser for 5 seconds — it does not block the page (top-right on desktop, app-style bottom sheet on mobile). Pick English or हिन्दी to switch; if you do nothing, the site stays in the current language (English by default). To change the language again, refresh the page to bring the chooser back.

Other commands:

```powershell
npm run lint
npx tsc --noEmit
npm run build
```

## Routes

Every page exists in both languages:

| Route | Page |
|---|---|
| `/en`, `/hi` | Home |
| `/en/services`, `/hi/services` | Services |
| `/en/projects`, `/hi/projects` | Our Work (capability demos) |
| `/en/products`, `/hi/products` | Products |
| `/en/products/navira-ledger-pro`, `/hi/products/navira-ledger-pro` | Product concept |
| `/en/about`, `/hi/about` | About Us |
| `/en/contact`, `/hi/contact` | Contact / project enquiry (`?quote=1` for quote context) |
| `/en/privacy`, `/hi/privacy` | Privacy Policy (draft — review required) |
| `/en/terms`, `/hi/terms` | Terms and Conditions (draft — review required) |

`POST /api/contact` handles enquiries. `sitemap.xml` and `robots.txt` are generated automatically.

## Language architecture

- Dictionaries: `src/i18n/dictionaries/en.ts` and `hi.ts` (typed; Hindi must satisfy the English shape).
- `src/proxy.ts` localizes unprefixed URLs using the `tn-locale` cookie, defaulting to English.
- `LanguageChooser` is a small non-blocking side widget shown once per page load (5 seconds, auto-dismiss). It preserves the current page, stores the preference in `localStorage` and a cookie, and uses client-side navigation. It does not reappear during client-side navigation — only on a full reload.
- Per-route metadata includes localized titles/descriptions, canonical URLs and `hreflang`.

## Environment variables

| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | Canonical origin for sitemap, robots and metadata (defaults to `https://technavira.com`) |
| `ENQUIRY_WEBHOOK_URL` | Optional monitored destination for full enquiry payloads. If unset, no enquiry is stored and the API returns an unavailable error. |

Never commit real credentials.

## Honest content policy

This site does not claim clients, testimonials, awards, certifications, years of experience or deployed products that do not exist. Product pages show real development status, and all interface visuals are labelled as illustrative. Founder details, social profiles and legal text are intentionally left as configurable placeholders until verified.

## Documentation

- `website-audit.md` — Phase 1 codebase audit
- `redesign-plan.md` — phased improvement plan
- `IMPLEMENTATION_LOG.md` — what was implemented, QA results and owner action items
