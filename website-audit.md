# Website Audit — TECH NAVIRA / Navira Tech

**Phase 1 deliverable · Audit date: 2026-12-07**
**Repository:** `TechNaviragit/Tech-Navira` (cloned locally to `C:\Users\yashu\OneDrive\Documents\Tech Navira\Tech-Navira`)
**Production site checked:** `https://technavira.com/` — currently mirrors the repository code (same copy, sections, labels and contact details).
**Local development:** `http://localhost:3000` (Next.js 16.5.0 / Turbopack).

> Scope: inspect before changing. No application code was modified in Phase 1. Checks run were read-only.

---

## 1. Technology stack and architecture

| Area | Current state |
|---|---|
| Framework | Next.js **16.5.0**, App Router, Turbopack for dev and build |
| Runtime | React **19.3.1**, React DOM 19.3.1, Node v26.13.0 (local) |
| Language | TypeScript 5, `strict: true`, path alias `@/*` → `./src/*` |
| Styling | Tailwind CSS **4.3.3** via `@tailwindcss/turbopack`; design tokens declared in `src/app/globals.css` with `@theme` |
| Animation | `framer-motion` 14.14.0, shared wrappers in `src/components/MotionPrimitives.tsx` |
| Icons | `lucide-react` 1.87.0 |
| Fonts | `next/font/google`: **Playfair Display** (headlines) + **Inter** (body), both `subsets: ["latin"]` only |
| Lint | ESLint 10 + `eslint-config-next` 16.5.0 |
| Tests | **None** — no test runner, no test files, no CI configuration |
| Deployment hints | Git history mentions Cloudflare Workers (`cacheComponents` disabled, `images.unoptimized: true`) |

### Git state at audit time
- Latest commits: real contact details added (`technavira@gmail.com`, WhatsApp `919336439733`), Cloudflare fixes, full 7-page site.
- Working tree after local setup: `package-lock.json` modified by `npm install`; `dev-server.log` untracked (created by the local dev-server capture). These are setup artifacts, not product changes.

### Baseline checks actually run
| Check | Result |
|---|---|
| `npm run dev` + HTTP GET `/`, `/about`, `/services`, `/projects`, `/products`, `/products/navira-ledger-pro`, `/contact` | All **HTTP 200** |
| `npx tsc --noEmit` | **Passed** — no type errors |
| `npm run lint` | **Failed — 1 error**: `src/components/Navbar.tsx:28` `react-hooks/set-state-in-effect` (synchronous `setMobileOpen(false)` inside `useEffect`) |
| `npm install` | 355 packages, 0 vulnerabilities; peer-dependency warnings from ESLint 10 vs. `eslint-config-next` plugins (non-blocking) |

---

## 2. Project structure

```
src/
  app/
    layout.tsx                  Root layout, fonts, global metadata, Navbar/Footer, MotionProvider
    globals.css                 Tailwind + @theme design tokens + 2 CSS media rules
    page.tsx                    Home (549 lines, "use client")
    services/page.tsx           Services (260 lines, "use client")
    projects/page.tsx           Projects / "Solution Blueprints" (140 lines, "use client")
    products/page.tsx           Product catalog with filter + search (457 lines, "use client")
    products/navira-ledger-pro/page.tsx  Product detail with tabs (422 lines, "use client")
    about/page.tsx              About (176 lines, "use client")
    contact/page.tsx            Contact (59 lines, "use client")
    api/contact/route.ts        POST enquiry API
    favicon.ico
  components/
    Navbar.tsx                  Fixed/sticky header, active state, mobile drawer
    Footer.tsx                  Logo, nav links, copyright
    ContactForm.tsx             Client form, validation, honeypot, status states
    MotionPrimitives.tsx        Reveal, StaggerGrid/Item, HoverLift, FloatingVisual, ParallaxCircuit
  lib/site-config.ts            Brand name, email, WhatsApp, hours, logo, NAV_LINKS
public/
  images/tech-navira-logo.png / .jpg   Brand mark only
  file.svg, globe.svg, next.svg, vercel.svg, window.svg   Unused create-next-app boilerplate
```

**Routing:** 7 static pages + 1 API route. No dynamic routes, no route groups, no middleware/proxy, no localized routes.
**Metadata:** Only root-level `title`/`description` in `layout.tsx`. **No** per-page metadata, canonical, Open Graph, hreflang, sitemap, robots, custom 404, loading or error boundary.
**i18n:** None. `<html lang="en">` is hard-coded. No Hindi strings, no Devanagari font, no locale persistence.
**Content source:** All copy is hard-coded inside page files as local constants (`SERVICES`, `PILLARS`, `BLUEPRINTS`, `PRODUCTS`, etc.). Only brand/contact data is centralized in `site-config.ts`. This will duplicate heavily once a second language is added.

---

## 3. Design system (current)

`globals.css` already defines a coherent token set:
- **Colors:** `#101113` deep black background, `#F5F2EA` warm ivory text, `#C5A46D` champagne gold accent, elevated/card surfaces, light-band equivalents, `#FF897D` error.
- **Typography:** display/headline = Playfair Display serif; body/label = Inter; full responsive type scale (`display-lg`, `headline-lg/md/sm`, `body-lg/md/sm`, `label-lg/md/sm`).
- **Spacing:** gutter `xs–xl` (4/8/16/24/32px), section `sm/lg` (48/96px).
- **Radius:** `sm` 4px → `xl` 24px, `full`.
- **Missing tokens:** shadows, focus-ring token, z-index scale, breakpoint documentation, form-control tokens, button variants, status/badge tokens. No dark/light mode switching required, but light "editorial bands" exist and need consistent rules.
- **Accessibility detail:** `overflow-x: hidden` on `body` masks overflow instead of fixing it; reduced-motion only disables `scroll-behavior` (Framer Motion `MotionConfig reducedMotion="user"` is correctly set, but `FloatingVisual` still declares an infinite loop animation).

Visual character today: dark + gold luxury/editorial, serif display type, decorative SVG circuit mockups, frequent blur-reveal and hover-lift animations. This is further from the requested Linear/Vercel/Stripe-inspired technical clarity than needed.

---

## 4. Page-by-page inventory

### Home (`/`)
Sections: (1) hero with serif headline, two CTAs, "ACID / Full-Stack / Modular" strip, SVG "NAVIRA CORE ARCHITECTURE" console mockup; (2) 8 service cards; (3) "Why Businesses Choose" light band with 4 cards; (4) 4-stage process + 6-item tech stack; (5) contact section with WhatsApp + email + hours + `ContactForm`.
CTAs: Explore Our Services, Get in Touch, Request a custom scope, all service cards, Chat on WhatsApp.
No FAQ, no industries, no demo portfolio, no final CTA, no language switcher, no pricing/quotation explanation.

### Services (`/services`)
Sections: hero, 6 "service pillars" cards (Billing & ERP, Web & Mobile, Workflow Automation, Cloud & API, Hardware/IoT, Custom), 3 "engagement models" cards.
Items lack the requested "what it is / problem / who needs it / what we can build / technologies / enquiry CTA" structure. No dedicated AI & Automation service category — AI is advertised in the brief but absent from the site.

### Projects (`/projects`)
Hero + 2 "Solution Blueprints" (Multi-Branch GST Billing, B2B Dealer Portal) with sector tags and two "highlight" tiles each; CTA band.
No project images, no status labels, no technologies list, no demo/GitHub links. Content is honestly labelled "Solution Blueprint / Reference Architecture" but the layout reads like case studies.

### Products (`/products`)
Hero + search field + 4 filter tabs; featured "Navira Ledger Pro" banner; 6 product cards (Ledger Pro, FlowEngine, Commerce Core, Pulse Mobile, CloudVault API, Insights BI); 3 "deployment tiers"; consultation band.
Filter/search work locally. Six products are presented as deployable software ("Ready-to-deploy… immediate operational clarity") with no status labels, screenshots, demos or implementation evidence.

### Product detail (`/products/navira-ledger-pro`)
Hero with "Enterprise Edition" badges and three capability stat tiles; interactive 3-tab capability panels; 4 technical specs; demo-request band.
The "console preview" is hand-written JSX/SVG markup, not a screenshot of working software. No live demo, source link, pricing, or verified status.

### About (`/about`)
Hero, 4 "metric" cards (ACID, API-First, Weekly, 100%), 3 operating principles, 3 "Dedicated Practice Leads" cards.
No company introduction, founding story, mission/vision, founder, team, real skills, contact CTA. "Senior architects" claim is unverifiable for a newly established company.

### Contact (`/contact`)
Hero, WhatsApp button, email + hours + "Mutual NDA signed before discovery", `ContactForm` with timeline select.
Email is displayed as plain text, not a `mailto:` link. No WhatsApp number shown as text, no budget/company/WhatsApp fields, no form-based "Request a Quote" path. No Privacy/Terms pages exist.

### Shared
- **Navbar:** fixed, solid on scroll/non-home, logo, 6 nav links with active colour, "Get a Free Consultation" CTA, mobile hamburger drawer. No language switcher, no dropdowns, no skip link.
- **Footer:** logo, one-line intro, nav links, copyright 2026 (hard-coded), "Crafted for enterprise reliability." No services column, contact, social, legal links or language switcher.
- **ContactForm:** name, email, service select, optional timeline select, message; client + server validation, honeypot, 5/min IP rate limit, 16 KB cap, success/error states, 5-second cooldown. Reused on Home and Contact.

---

## 5. Functionality that works and must be preserved

1. All 7 routes render and respond 200; client navigation via `next/link`.
2. Sticky header background transition and active-page highlighting.
3. Mobile menu toggle with `aria-expanded` / `aria-controls` and route-change close.
4. Product catalog search + category tabs with live filtering.
5. Product detail capability tabs.
6. Framer Motion reveal/stagger/hover system with reduced-motion awareness.
7. Contact form: client validation, field-level errors, honeypot, rate limiting, body-size cap, sanitisation, loading/success/error states.
8. WhatsApp deep link via `SITE_CONFIG.whatsappUrl` with prefilled message.
9. Security headers in `next.config.ts` (CSP, X-Frame-Options, nosniff, Referrer-Policy, Permissions-Policy, DNS prefetch off) and `poweredByHeader: false`.
10. Centralized brand/contact config in `site-config.ts`.

---

## 6. Findings

### 6.1 Misleading or unverifiable claims (highest priority)

| # | Location | Claim / issue | Why it is a problem |
|---|---|---|---|
| 1 | `app/page.tsx:178-188`, `layout.tsx:24-28` | "Powering Businesses…", "high-reliability", "architected for speed, security, measurable operational return" | Strong performance/engineering promises with no evidence; new company. |
| 2 | `app/page.tsx:266` | "**Enterprise Ready**" badge on a decorative mockup | Implies certified/verified product status. Remove or relabel as "Illustrative architecture". |
| 3 | `app/page.tsx:277-322` | "GST & IRN / Automated tax compliance", "Idempotent retry queues", "Multi-Region API Gateway", "ACID" presented as live console output | It is static JSX, not a working system. Must be labelled as a concept/illustration or replaced with a real demo. |
| 4 | `app/page.tsx:399` | "We combine **senior software engineering**… aligned with your revenue goals" | Unverifiable team/results claim. |
| 5 | `app/about/page.tsx:66, 143` | "mission-critical software teams trust…", "**senior architects** — never handed off to junior generalists" | Implies a large, verified engineering organisation. |
| 6 | `app/about/page.tsx:12-17` | "100% source & schema ownership", "Weekly live staging previews" | Process promises must be confirmed as actual policy. |
| 7 | `app/services/page.tsx:44, 68-75` | "Sub-second edge rendering", "24/7 telemetry alerting", "Private VPC provisioning", "zero-downtime CI/CD" | Specific technical/SLA claims with no implementation proof. |
| 8 | `app/services/page.tsx:108-130` | Fixed-scope squads, dedicated pod, SLA/advisory engagement models | May be offered in future, but currently unsupported; keep only if the company can actually deliver. |
| 9 | `app/products/page.tsx:154-155` | "**Ready-to-deploy** … engineered for immediate operational clarity" | Explicitly flagged in the brief as unsupported. |
| 10 | `app/products/page.tsx:226-299`, `navira-ledger-pro/page.tsx:210-267` | "IRN Verified", "GST Synced", "ACID Safe", "Enterprise Edition", "high-volume finance teams" | No working product, no screenshots, no test evidence in the repo. |
| 11 | `app/contact/page.tsx:19,45` | "responds within one business day", "Mutual NDA signed before discovery" | API only writes to `console.info`; no email/notification destination exists. Promise cannot be honoured without a monitored channel. |
| 12 | `app/page.tsx:515` / `api/contact/route.ts` | Same one-business-day promise on home | Same issue. |
| 13 | `app/page.tsx:480` | "Battle-tested stacks" for React/Node/Python/Flutter/PostgreSQL/AWS | "Battle-tested" is a maturity claim; list as technologies used/familiar instead. |
| 14 | `components/Footer.tsx:62` | "Crafted for enterprise reliability." | Unsupported enterprise positioning. |
| 15 | `app/projects/page.tsx` | "Solution Blueprints" styled like case studies with sector labels and impact tiles | Honest wording exists, but visual language implies delivered client work. Needs clear Demo/Prototype labels. |

**No customer names, testimonials, ratings, awards, certifications or 10+ year claims were found** — good, keep it that way.

### 6.2 Products and implementation status

| Product | Code/demo found | Screenshots | Current claim | Audit status |
|---|---|---|---|---|
| Navira Ledger Pro | Detail page + static JSX mockup only | None | Available / "Enterprise Edition" | **Unverified — treat as In Development / Concept** until owner confirms a working build |
| Navira FlowEngine | None | None | Event pipelines "without manual entry" | **Concept only** |
| Navira Commerce Core | None | None | "Headless B2B ordering portal" | **Concept only** |
| Navira Pulse Mobile | None | None | "Offline-first iOS and Android app" | **Concept only** |
| Navira CloudVault API | None | None | "Unified payment gateway router" | **Concept only** |
| Navira Insights BI | None | None | "Real-Time SQL Engine" dashboard | **Concept only** |

`public/` contains only the brand logo (PNG/JPG) and unused Next/Vercel starter SVGs — **no product screenshots or demo assets exist**.

### 6.3 Duplication and content structure

- Service list duplicated on Home (8 cards) and Services (6 pillars) with overlapping wording.
- "Chat on WhatsApp" CTA repeats on Home, Products, Product detail and Contact.
- Contact form appears twice (Home + Contact) with the same copy and default service.
- Nav links duplicated verbatim in Navbar and Footer.
- Billing/ERP messaging repeated across Home, Services, Projects, Products and Product detail.
- All copy is local to components → a second language would multiply hardcoded strings across ~9 files.
- Long paragraphs and dense jargon ("idempotent retry queues", "relational database schemas", "CGST · SGST · IGST Rules") conflict with "easy to understand for non-technical customers".

### 6.4 Technical and SEO issues

1. **Every page is a Client Component** (`"use client"`), including static marketing content. Works, but ships unnecessary JS and prevents keeping translation dictionaries server-side.
2. **ESLint error** at `Navbar.tsx:28` (setState in effect).
3. **No per-page metadata**, canonical URLs, Open Graph tags, `robots`, `sitemap`, `not-found` or OG image.
4. **No i18n**: hard-coded `lang="en"`, Latin-only font subsets, no Hindi, no URL locales, no hreflang, no preference persistence.
5. **Email is not clickable** on Contact/Home; no `mailto:` link anywhere.
6. **Contact backend limitation**: enquiry is logged to stdout only; no delivery/persistence. In-memory rate limit is per-process (won't work correctly across serverless instances). No fields for WhatsApp/company/budget.
7. **CSP uses `'unsafe-inline'` for scripts and styles** without nonces — acceptable for current inline styles but worth reviewing during security pass.
8. **Unused boilerplate assets** in `public/` (`next.svg`, `vercel.svg`, `file.svg`, `globe.svg`, `window.svg`) should be removed.
9. **`overflow-x: hidden`** hides layout overflow rather than resolving it; responsive behaviour must be verified with real viewports.
10. **No tests, no CI, no QA checklist**; no console-error monitoring.
11. **`dev-server.log`** and modified `package-lock.json` are local setup artifacts to clean up before committing.

### 6.5 Accessibility issues

- No skip-to-content link.
- Active links use colour only; no `aria-current="page"`.
- Mobile drawer has no Escape-to-close, no focus trap, and no body scroll lock.
- Tab widgets use `role="tab"` / `aria-selected` but lack `aria-controls`, associated `role="tabpanel"`, and arrow-key navigation.
- Filter tablist lacks keyboard arrow behaviour and panel association.
- Decorative SVG mockups use `aria-hidden`, which is correct; but product "console" text is presented as factual UI without a caption.
- Error colour `#FF897D` on dark is fine; small gold-border text `#5B4315` on dark is low contrast and should be avoided for body copy.
- Reduced-motion is partially handled; infinite float animation should be disabled under `prefers-reduced-motion`.
- Hindi text will need line-height and font fallback work; Latin-only Inter has no Devanagari glyphs.

---

## 7. Improvement plan (summary)

Detailed execution plan is in `redesign-plan.md`. Priority order:

1. **Truthfulness first** — remove/downgrade every unsupported claim; label all product/demo content by real status; add no invented clients or credentials.
2. **Design system** — modernise tokens, replace serif display with a technical sans, introduce Noto Sans Devanagari, document buttons/cards/forms/statuses/focus/breakpoints.
3. **Bilingual architecture** — localized URL structure, typed dictionaries, hreflang + localized metadata, language switcher that preserves the current page, localStorage + cookie persistence.
4. **Content rebuild** — homepage section order per brief, four honest service categories, genuine About, honest Work/Products pages, FAQ, industries, transparent quotation approach.
5. **Contact & legal** — full enquiry fields, validated and localized, spam protection retained, clear delivery path, Privacy/Terms pages with owner-supplied details.
6. **SEO / performance / a11y** — server components for static content, per-route metadata, sitemap/robots/404, semantic headings, keyboard support, reduced motion, image hygiene.
7. **QA** — route × language × viewport matrix, link audit, lint/type/build, console-error check, documentation log after each phase.

### Owner decisions needed before Phase 2/3 implementation
1. Does any working product/demo exist (Ledger Pro or otherwise)? URL, repository, screenshots?
2. Founder/team details to publish — or leave a clearly marked configurable placeholder?
3. Confirm `technavira@gmail.com` and `+91 93364 39733` are correct and monitored. Any verified social profiles?
4. Preferred enquiry delivery (email notification integration, WhatsApp, or console log until configured).
5. Preferred language URL scheme (`/en/…` + `/hi/…` recommended vs. `/` + `/hi/…`).
6. Brand naming: brief says "Navira Tech", current site says "TECH NAVIRA" — choose one for consistency.
7. Canonical production domain for sitemap/hreflang (assume `https://technavira.com/` unless told otherwise).
8. Legal content source for Privacy Policy and Terms (owner-provided text or clearly-labelled review-ready draft).
