# Tech Navira Website

Bilingual (English + हिन्दी) website for Tech Navira — a new technology company building practical tools that make business work simpler — with a private Project Enquiry Management System powered by Supabase Database and Supabase Authentication.

- **Live:** [https://navirraa.vercel.app](https://navirraa.vercel.app)
- **Repository:** [https://github.com/yashuyogesh11-beep/navirraa](https://github.com/yashuyogesh11-beep/navirraa)
- **Admin console:** [https://navirraa.vercel.app/admin](https://navirraa.vercel.app/admin) (authorized administrators only)

## Stack

- Next.js 16 (App Router, Turbopack), React 19, TypeScript (strict)
- Tailwind CSS 4 with a custom token layer in `src/app/globals.css`
- Framer Motion for restrained reveal/hover interactions
- `next/font`: Inter, Inter Tight, Noto Sans Devanagari
- Supabase PostgreSQL (Database + Row Level Security) and Supabase Auth (`@supabase/supabase-js`, `@supabase/ssr`)
- Hosted on Vercel (free tier)

No paid email service, SMTP, Resend or third-party CRM is used. Every enquiry is stored directly in Supabase.

## Project Enquiry System

### How it works

1. A visitor submits the existing Project Enquiry form (`/en/contact` or `/hi/contact`).
2. `POST /api/contact` validates and sanitizes the submission on the server, checks the honeypot field, applies an in-memory per-IP rate limit (5 requests/minute) and inserts the row into `public.enquiries` using the Supabase anon/publishable key.
3. The exact success message is returned **only after Supabase confirms the insert**:

   > Thank you for contacting Tech Navira. Your enquiry has been received successfully. Our team will review your requirements and get back to you soon.

   If storage is unconfigured or the insert fails, the form shows an error and keeps the visitor's details.
4. Administrators sign in at `/admin/login` with the administrator password (no email is asked) and manage enquiries at `/admin` and `/admin/enquiries`.

### Stored fields

| Column | Notes |
|---|---|
| `full_name` | Required, 2–100 characters |
| `email` | Required, stored lowercase, valid email format |
| `whatsapp` | Optional, validated phone format |
| `company` | Optional, up to 150 characters |
| `service` | `billing`, `web`, `webapp`, `mobile`, `ai`, `other` |
| `budget` | `""` (prefer to discuss), `small`, `medium`, `large` |
| `description` | Required, 10–4000 characters |
| `status` | Default `New`; one of `New`, `Contacted`, `In Progress`, `Completed`, `Rejected` |
| `reference_id` | Internal reference `TN-XXXXXXXX` (shown to users/admin without the `TN-` prefix) |
| `locale` | Form language (`en` or `hi`) |
| `created_at`, `updated_at` | Submission and last-update timestamps (trigger-maintained) |

### Admin dashboard

- **Overview** (`/admin`): Total, New, Contacted and Completed enquiry counts, full status breakdown and latest five enquiries.
- **Enquiries** (`/admin/enquiries`): table with Client Name, Email, WhatsApp, Service, Budget, Submission Date, Status and Actions (View, Delete); responsive cards on mobile/tablet.
- **Details modal**: every submitted field including the complete project description, plus status update and delete with confirmation.
- **Search & filters**: search by client name, search by email, filter by service, filter by status, sort newest/oldest, pagination.
- **States**: loading skeletons, empty states (no enquiries yet / no filter matches), inline errors, toast feedback, sign-out.
- **Design**: dark Tech Navira surface (near-black + lime accent) with no decorative animation.

### Routes

Every public page exists in both languages:

| Route | Page |
|---|---|
| `/en`, `/hi` | Home |
| `/en/services`, `/hi/services` | Services |
| `/en/products`, `/hi/products` | Products |
| `/en/about`, `/hi/about` | About Us |
| `/en/contact`, `/hi/contact` | Contact / project enquiry (`?quote=1` for quote context) |
| `/en/privacy`, `/hi/privacy` | Privacy Policy (draft — review required) |
| `/en/terms`, `/hi/terms` | Terms and Conditions (draft — review required) |
| `/admin/login` | Admin sign-in (no public registration) |
| `/admin` | Protected dashboard overview |
| `/admin/enquiries` | Protected enquiry management |

`POST /api/contact` handles enquiries. `sitemap.xml` and `robots.txt` are generated automatically; `robots.txt` disallows `/admin` and `/api/`. `/admin` pages also send `noindex` metadata.

## Security Model

- **Row Level Security is enabled** on `public.enquiries` and `public.admin_users`.
- **Public (anon)**: may only `INSERT` into `enquiries`, and only the content columns (`reference_id`, `full_name`, `email`, `whatsapp`, `company`, `service`, `budget`, `description`, `locale`). `status` always defaults to `New`; `created_at`/`updated_at` are defaults/triggers. Public visitors cannot `SELECT`, `UPDATE` or `DELETE`, and cannot access any other table or execute `is_admin()`.
- **Authenticated users**: `SELECT`/`UPDATE`/`DELETE` on `enquiries` are allowed only when `public.is_admin()` returns true. `is_admin()` is a `security definer` function that requires both a matching Supabase Auth `user_id` **and** the matching JWT email in `public.admin_users`.
- **Allowlist management**: `admin_users` has RLS with read-only access for admins and no write policies; rows can only be added via SQL or the Supabase service role in the dashboard. No service role key is used or exposed anywhere in the app.
- **Route protection**: `src/proxy.ts` refreshes Supabase session cookies and verifies `is_admin()` on every `/admin` request; the dashboard layout (`requireAdminPage()`), login page, Server Actions (`updateEnquiryStatus`, `deleteEnquiry`) and RLS all enforce authorization independently.
- **Input validation**: server-side whitelisting, length limits, tag stripping and control-character sanitization in the API route, plus database `CHECK` constraints and an RLS `WITH CHECK` policy.
- **Spam protection**: hidden honeypot field (rejected without saving), per-IP in-memory rate limit (5 requests/minute), database trigger limiting the same email to 5 enquiries per rolling 10 minutes, and strict payload size limit.
- **Auth config**: public signup is disabled in Supabase Auth (`disable_signup: true`); there is no registration UI and no signup endpoint in the app.

## Supabase Setup

The existing project already has the schema and auth settings applied. To recreate or set up another project, follow these exact steps.

### 1. Create/select the project

1. Sign in at [https://supabase.com/dashboard](https://supabase.com/dashboard) and open your project (free plan).
2. Open **Project Settings → API** and copy:
   - **Project URL** → `NEXT_PUBLIC_SUPABASE_URL`
   - **anon / publishable key** → `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - Never copy or use the `service_role` key in application env vars.

### 2. Run the SQL migration

Open **SQL Editor → New query**, paste the entire contents of:

```text
supabase/migrations/20261219000000_enquiry_management.sql
```

and click **Run**. This creates `enquiries`, `admin_users`, `is_admin()`, the updated-at and rate-limit triggers, indexes, grants and all RLS policies. With the Supabase CLI you can run `supabase db push` instead.

### 3. Configure Supabase Authentication

1. Go to **Authentication → Sign In / Providers** (or **Authentication → Providers → Email**) and keep **Email** enabled.
2. Go to **Authentication → Settings** (User Signups) and turn **OFF** *Allow new users to sign up* (this sets `disable_signup: true`).
3. Set **Site URL** to `https://navirraa.vercel.app`.
4. Add **Redirect URLs**:
   - `https://navirraa.vercel.app/**`
   - `http://localhost:3000/**` (for local development)

The existing project was configured through the Supabase Management API with:

```json
{
  "disable_signup": true,
  "site_url": "https://navirraa.vercel.app",
  "uri_allow_list": "https://navirraa.vercel.app/**,http://localhost:3000/**"
}
```

### 4. Create the administrator account

The admin console uses a **password-only** sign-in form. Behind the scenes it authenticates to a single Supabase Auth user whose identifier is kept in the server-only `ADMIN_LOGIN_EMAIL` variable; visitors never type or see an email. Do **not** enable public signup.

1. Go to **Authentication → Users → Add user → Create new user**.
2. Enter a private identifier email (for example `admin@your-project.invalid`) and the administrator password. The password lives only in Supabase Auth — never commit it or hardcode it in the app.
3. Tick **Auto Confirm User** so the account can sign in immediately.
4. Set `ADMIN_LOGIN_EMAIL` to the same identifier in `.env.local` and in Vercel (Production, Preview and Development).

### 5. Authorize the admin in the database allowlist

1. Open `supabase/admin_setup.sql`.
2. Replace the placeholder identifier with the same admin email used in step 4.
3. Paste the script into **SQL Editor** and click **Run**.
4. Verify it returns the single authorized admin:

```sql
select a.user_id, a.email, a.created_at
from public.admin_users a
order by a.created_at;
```

The administrator can now sign in at `/admin/login` using only the password and see every submitted enquiry. Failed login attempts are rate-limited (8 failed attempts per 10 minutes per IP). To change the password, update the user in Supabase Auth; to revoke access, delete the row from `public.admin_users` (and optionally delete the auth user).

### 6. Verify RLS (optional)

Using the anon key from a script or the REST API:

- `GET /rest/v1/enquiries` with the anon key → returns no rows / permission denied.
- `POST /rest/v1/enquiries` with valid fields and the anon key → succeeds (row status is `New`).
- `PATCH` or `DELETE /rest/v1/enquiries?id=eq.<id>` with the anon key → affects 0 rows / denied.
- `GET /rest/v1/enquiries` as a non-allowlisted authenticated user → returns no rows / empty array.
- `GET /rest/v1/enquiries` as an allowlisted admin → returns enquiry rows.

## Environment Variables

Copy `.env.example` to `.env.local` for local development:

```powershell
Copy-Item .env.example .env.local
```

| Variable | Purpose | Example |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | Canonical origin for metadata, sitemap and robots | `https://navirraa.vercel.app` |
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase project URL | `https://<project-ref>.supabase.co` |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase anon/publishable key (RLS-protected) | `<anon-or-publishable-key>` |
| `ADMIN_LOGIN_EMAIL` | Server-only Supabase Auth identifier for the password-only admin login | `admin@your-project.invalid` |

Never commit `.env.local` or any real key. `.gitignore` ignores `.env*` except `.env.example`. The `service_role` key is not required by this app. The administrator password is stored only in Supabase Auth, not in environment variables or source code.

## Vercel Deployment

1. Ensure these environment variables exist for **Production**, **Preview** and **Development** in the Vercel project (**Settings → Environment Variables**), or via the CLI:

   ```powershell
   vercel env add NEXT_PUBLIC_SUPABASE_URL production
   vercel env add NEXT_PUBLIC_SUPABASE_ANON_KEY production
   vercel env add NEXT_PUBLIC_SITE_URL production
   vercel env add ADMIN_LOGIN_EMAIL production
   ```

   Use the Project URL, anon/publishable key, `https://navirraa.vercel.app`, and the same internal admin identifier used in Supabase Auth respectively. Repeat for `preview` and `development` if needed. Do not add `service_role`.

2. Push to GitHub (`main`) for the Git integration, or deploy directly:

   ```powershell
   vercel --prod
   ```

3. Redeploy after changing environment variables — Vercel only injects the new values on a new build.
4. Verify:
   - Submit the form at `https://navirraa.vercel.app/en/contact` and confirm the exact success message appears.
   - Confirm the row exists in Supabase (`select * from public.enquiries order by created_at desc;`).
   - Sign in at `https://navirraa.vercel.app/admin/login` with the administrator password (no email field).
   - Confirm the submitted test enquiry appears under `/admin` and `/admin/enquiries`.
   - Confirm signed-out visits to `/admin` and `/admin/enquiries` redirect to `/admin/login`.

## Run Locally

```powershell
npm install
# fill .env.local with real Supabase URL and anon/publishable key
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Every page load (including a refresh) shows a small language chooser for 5 seconds — it does not block the page (top-right on desktop, app-style bottom sheet on mobile). Pick English or हिन्दी to switch; if you do nothing, the site stays in the current language (English by default).

Admin console: [http://localhost:3000/admin](http://localhost:3000/admin) (redirects to `/admin/login`).

Other commands:

```powershell
npm run lint
npx tsc --noEmit
npm run build
```

## Language Architecture

- Dictionaries: `src/i18n/dictionaries/en.ts` and `hi.ts` (typed; Hindi must satisfy the English shape).
- `src/proxy.ts` handles `/admin` protection and refreshes Supabase auth cookies first, then localizes unprefixed public URLs using the `tn-locale` cookie, defaulting to English.
- `LanguageChooser` is a small non-blocking side widget shown once per page load (5 seconds, auto-dismiss). It preserves the current page, stores the preference in `localStorage` and a cookie, and uses client-side navigation.
- Per-route metadata includes localized titles/descriptions, canonical URLs and `hreflang`.

## Honest Content Policy

This site does not claim clients, testimonials, awards, certifications, years of experience or deployed products that do not exist. Product pages show real development status, and all interface visuals are labelled as illustrative. Founder details, social profiles and legal text are intentionally left as configurable placeholders until verified.

## Documentation

- `supabase/migrations/20261219000000_enquiry_management.sql` — database schema, functions, triggers, grants and RLS policies
- `supabase/admin_setup.sql` — template to authorize the password-only admin account in the database allowlist
- `website-audit.md` — Phase 1 codebase audit
- `redesign-plan.md` — phased improvement plan
- `IMPLEMENTATION_LOG.md` — what was implemented, QA results and owner action items
