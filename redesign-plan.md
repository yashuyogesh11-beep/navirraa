# Redesign & Improvement Plan — Navira Tech

**Prepared:** 2026-12-07 · **Status:** Phase 1 complete, awaiting approval for Phase 2
**Related audit:** `website-audit.md` in the same directory.

---

## 0. Non-negotiable principles

1. **Truth over polish.** New company, no invented clients, testimonials, awards, certifications, case studies, years of experience or large team. No demo presented as a client project.
2. **Preserve what works.** Next.js 16 App Router + TypeScript + Tailwind 4 stay. Reuse Navbar, Footer, ContactForm, MotionPrimitives, site-config, security headers, honeypot/rate-limit API.
3. **Two complete languages.** English and Hindi, including metadata, forms, validation, FAQs, footer and navigation. Natural Hindi copy, not literal translation.
4. **Clarity over flash.** Premium dark-first, technical, calm. Reduce blur reveals, floating loops and decorative mockups. No generic stock/business photos.
5. **Small, maintainable code.** Typed content dictionaries, reusable components, no duplicated copy, no unnecessary dependencies, no secrets.

**Positioning:** "Your Technology Partner for Software, AI and IoT Solutions."
**Supporting line:** "We build custom software, websites, mobile applications, AI-powered solutions and IoT systems to help businesses, startups and educational institutions solve real-world problems."
**Brand name:** keep `TECH NAVIRA` until owner chooses otherwise (see open decisions in audit §7).

---

## Phase 1 — Audit ✅ COMPLETE

Delivered: `website-audit.md` (this repo root) + `redesign-plan.md`.
Baseline recorded: 7/7 routes return 200, TypeScript passes, ESLint has 1 error (`Navbar.tsx:28`), no tests, no i18n, no per-page SEO, no real product screenshots or demos.
**Gate:** awaiting your approval before Phase 2.

---

## Phase 2 — Design system, header/navigation, bilingual architecture

### 2.1 Design system (`src/app/globals.css`, new `src/components/ui/*`)
- Keep the dark-first palette but refine: neutral `#0B0C0E`/`#101113` surfaces, warm ivory text, a single restrained accent (champagne gold tuned for AA contrast), semantic success/error/warning/surface tokens.
- Replace Playfair Display headings with a modern technical sans (e.g. Geist/Inter Tight via `next/font/google`) for a Linear/Vercel-like clarity; keep typography scale but tighten display sizes and letter-spacing.
- Add `Noto Sans Devanagari` (Devanagari + latin subsets) with a font-family fallback chain; adjust line-height for Hindi so glyphs never clip.
- Document tokens: colours, type scale, spacing, radius, shadow, focus ring, z-index, buttons (primary/secondary/ghost), cards, badges/statuses, inputs/selects/textarea, form errors, breakpoints (`sm 640 / md 768 / lg 1024 / xl 1280`).
- Add `:focus-visible` ring globally; ensure AA contrast for small text; disable the infinite float animation under `prefers-reduced-motion` and set `ScrollBehavior` to auto.
- Remove `body { overflow-x: hidden }` as a crutch after verifying no overflow at each breakpoint.

### 2.2 Header & navigation (`src/components/Navbar.tsx`)
- Sticky header with solid/blur background on scroll, logo left, nav centre, **language switcher + "Discuss Your Project" CTA** right; mobile hamburger drawer with full nav + language switcher + CTA.
- Nav items: Home, Services, Our Work (`/projects`), Products, About Us, Contact — labelled from dictionaries in both languages.
- Active state with `aria-current="page"` plus colour, not colour alone.
- Add skip-to-content link, Escape-to-close and focus return for the mobile drawer; fix the ESLint `setState-in-effect` error without losing route-change close behaviour.
- Add restrained dropdowns only where genuinely useful (Services and Products), keyboard accessible.

### 2.3 Hindi/English architecture
Recommended structure, following the Next.js 16 internationalization guide in `node_modules/next/dist/docs/app/guides/internationalization.md`:

```
src/app/[lang]/layout.tsx        localized <html lang>, dictionary provider, Navbar/Footer
src/app/[lang]/page.tsx          home
src/app/[lang]/services/page.tsx
src/app/[lang]/projects/page.tsx
src/app/[lang]/products/page.tsx
src/app/[lang]/products/navira-ledger-pro/page.tsx
src/app/[lang]/about/page.tsx
src/app/[lang]/contact/page.tsx
src/app/[lang]/not-found.tsx, error.tsx
src/app/api/contact/route.ts     unchanged path, localized error messages
src/proxy.ts                     locale detection/redirect (Next 16 "proxy", not middleware)
src/i18n/dictionaries/en.ts, hi.ts   typed dictionaries, server-only
src/i18n/config.ts               locales = ["en", "hi"], defaultLocale = "en"
src/i18n/get-dictionary.ts       typed loader; notFound() on unknown locale
src/components/LanguageSwitcher.tsx  client component
```

- `/` redirects to `/en` (or the saved locale) via `proxy.ts`, preserving path and query string. `Accept-Language` used as fallback; cookie `tn-locale` mirrors `localStorage` preference so server rendering can honour it.
- Switcher maps the current pathname to the same page in the other locale (e.g. `/hi/services` ↔ `/en/services`), uses `Link`/router so the visitor stays on the equivalent page, and writes both `localStorage` and cookie.
- `generateMetadata` per route: translated title/description, Open Graph title/description/locale, canonical URL, `alternates.languages` hreflang for `en`/`hi`/`x-default`.
- Convert static pages to Server Components; dictionaries stay server-side and only the strings needed by small client islands (tabs, form, switcher, menu) are passed as typed props — no machine translation, no client-side dictionary bundle.
- All visible strings, placeholders, validation messages, ARIA labels, metadata and footer text come from the dictionaries. No hardcoded English left in shared components.

### 2.4 Phase 2 checks
`npm run lint`, `npx tsc --noEmit`, `npm run dev`, verify `/`, `/en`, `/hi`, language switch from every page, mobile drawer keyboard behaviour. Update `IMPLEMENTATION_LOG.md`.

---

## Phase 3 — Home, Services, Our Work, Products, About

### 3.1 Homepage order (exact)
1. **Hero** — "Turning Your Ideas Into Technology." + brief description, CTAs *Explore Our Services* / *Discuss Your Project*. Visual: genuine product UI demo if one exists, otherwise a clearly-labelled technical concept illustration (no fake dashboard status badges).
2. **Capability introduction** — Custom Development, AI Integration, Business Automation, IoT Development. No fake logos or numbers.
3. **Services overview** — four categories: Software Development; Websites & Applications; AI & Automation; IoT & Embedded Solutions. Each: heading, plain-language description, customer benefits, 2–3 relevant examples, Learn More CTA.
4. **Why Choose Navira Tech** — requirements-based solutions, custom-built, clear communication, transparent process, practical/scalable implementation, agreed post-delivery support.
5. **Our Work / Demonstrations** — Demo Projects / Working Prototypes / Technical Experiments, each labelled **Demo**, **Prototype** or **Client Project**, with screenshot, description, technologies, status and demo link where available. If no real artefacts exist, show a designed capability showcase instead of empty cards.
6. **How We Work** — five steps: Understand Requirements → Planning & UI/UX → Development → Testing & QA → Deployment & Support.
7. **Industries We Serve** — small businesses, startups, educational institutions, retail/e-commerce, service businesses, manufacturing/IoT — explicitly "industries we build for", **not** existing clients.
8. **FAQ** — the eight questions from the brief with accurate answers.
9. **Final CTA** — "Have an Idea? Let's Build It." → Discuss Your Project.

### 3.2 Services page
Four main categories only, each with: what it is, problem solved, who needs it, what we can build, relevant technologies, project enquiry CTA. Preserve the working enquiry links. AI and IoT become first-class services. Engagement models/pricing claims removed in favour of the transparent quotation section (Phase 4).

### 3.3 Our Work page
Honest headline: the portfolio is being built. Premium showcase where each card carries status label, image/screenshot, description, tech stack, demo URL and GitHub URL if public. No invented results or client names. If no assets are supplied, render the capability showcase with clear "Demo/Prototype" labelling.

### 3.4 Products page + Ledger Pro detail
- Every product gets a verified status: **Available / Beta / In Development / Coming Soon**. With no evidence today, all will be shown as **In Development** or **Coming Soon** until the owner supplies a working build.
- Remove "ready-to-deploy", "enterprise-grade", "fully automated", "Enterprise Ready", "IRN Verified", "GST Synced" and similar claims unless demonstrably true.
- Add real screenshots only if supplied; demo access only if functional. Keep the existing filter/search and tab interactions as reusable client islands.
- Preserve product detail route and WhatsApp/demo-request CTAs, relabelled honestly.

### 3.5 About page
Genuine introduction: why the company was established, mission, vision, founder section (configurable placeholder `founder: null` in `site-config.ts` until real details are provided), real skills/development philosophy, contact CTA. Remove "senior architects", "100% ownership", "mission-critical trust" and metric-style cards that are not verifiable.

### 3.6 Phase 3 checks
`lint`, `tsc`, route × language review, content audit against claim list in `website-audit.md §6.1`, responsive spot-check at 1440/1024/768/390. Update `IMPLEMENTATION_LOG.md`.

---

## Phase 4 — Contact, quotation, footer, SEO, accessibility

### 4.1 Contact & enquiry
Fields: Full Name, Email Address, WhatsApp Number (optional), Company Name (optional), Service Required, Project Description, Estimated Budget (optional). Request-a-Quote uses the same form with a quote context. Add:
- client + server validation with localized messages, accessible error summaries and `aria-describedby`;
- success/error states with reference ID, honeypot + rate limiting retained;
- API updated for new fields, sanitisation, 16 KB cap, **no full PII in logs** (log reference ID and non-sensitive metadata);
- an actual delivery path chosen by the owner (email notification integration via environment variables, or documented console-only mode until configured);
- `mailto:` email link and clickable WhatsApp link using verified details only.

### 4.2 Quotation approach (new section/page)
No fixed prices. Explain: scope discussed first, price depends on requirements, timeline depends on complexity, maintenance/support agreed separately. Clear "Request a Quote" CTA into the enquiry form.

### 4.3 Footer
Logo, short intro, Services column, Navigation column, Contact (verified email + WhatsApp), verified social profiles only (omit if none), Privacy Policy, Terms and Conditions, language switcher, dynamic copyright year. Legal pages use owner-supplied text; if a draft is needed it must be marked "review required" and contain no invented legal entity details.

### 4.4 SEO & performance
- `app/[lang]/sitemap.ts`, `robots.ts`, `opengraph-image`, per-route `generateMetadata`, canonical + hreflang, proper heading hierarchy (one H1 per page).
- Structured data limited to `Organization` with verified name/url/email — **no** address, rating or aggregate data.
- Static marketing content rendered as Server Components; small client islands for interactivity; lazy-load non-critical visuals; use `next/image` with explicit dimensions/`sizes` where real screenshots exist; keep `images.unoptimized: true` if Cloudflare Worker deployment requires it.
- Custom `not-found.tsx` and `error.tsx` in both languages.

### 4.5 Accessibility
Skip link, visible focus, semantic nav/labels, keyboard-operable tab widgets (arrow keys, `aria-controls`, `tabpanel`), mobile drawer Escape/focus management, meaningful alt text, sufficient contrast, reduced-motion support, Hindi line-height checks, screen-reader-friendly status labels.

### 4.6 Phase 4 checks
`lint`, `tsc`, `npm run build`, link crawl, form submit (valid/invalid/honeypot/rate-limit), metadata inspection on every route in both languages. Update `IMPLEMENTATION_LOG.md`.

---

## Phase 5 — QA and handover

- **Route matrix:** all 7 pages × `en`/`hi` × desktop/laptop/tablet/mobile (1440, 1280, 1024, 768, 390 px).
- **Interaction matrix:** nav links, language switcher (same page preserved), mobile menu, dropdowns, catalog search/filter, product tabs, all CTAs, WhatsApp, email, product/demo links, footer links, form success/error.
- **Quality gates:** zero ESLint errors, zero TypeScript errors, successful production build, no console errors, no horizontal overflow, no clipped Hindi text, no dead buttons or `href="#"`.
- **Performance:** inspect bundle/client-component count, image weights, font subsets; record before/after notes.
- **Documentation:** final `IMPLEMENTATION_LOG.md` with what changed, what was deliberately removed, and owner action items (real product demos, founder info, legal text, email delivery credentials).

**Gate:** final report for your review.

---

## Deliverables checklist

| Phase | Files / outputs | Status |
|---|---|---|
| 1 | `website-audit.md`, `redesign-plan.md` | ✅ Complete |
| 2 | Design tokens, UI primitives, localized routing, dictionaries, header/footer shell | Awaiting approval |
| 3 | Rebuilt Home, Services, Projects, Products, Product detail, About | Awaiting approval |
| 4 | Contact/quote, legal pages, SEO/a11y/performance | Awaiting approval |
| 5 | QA report, implementation log, screenshots, final report | Awaiting approval |

## Open decisions required from owner

1. Working product/demo assets? (determines what can be labelled Available/Beta vs. Concept)
2. Founder/team details to publish, or configurable placeholder.
3. Confirm email + WhatsApp details and whether they are monitored.
4. Enquiry delivery method (email integration vs. console-only for now).
5. Language URL scheme — recommendation: `/en/...` + `/hi/...` with `/` redirect.
6. Brand name — "Navira Tech" (brief) vs. "TECH NAVIRA" (current).
7. Canonical production domain — assume `https://technavira.com/`.
8. Legal page content source for Privacy Policy and Terms.

**No implementation work has started beyond Phase 1. Waiting for your approval to proceed to Phase 2.**
