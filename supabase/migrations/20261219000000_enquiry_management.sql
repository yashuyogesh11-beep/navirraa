-- Tech Navira — Project Enquiry Management System
-- Creates the enquiries table, the admin allowlist, RLS policies, and supporting functions.
-- Safe to run once on a fresh Tech Navira Supabase project (PostgreSQL 15+).

-- ---------------------------------------------------------------------------
-- 1. Enquiries
-- ---------------------------------------------------------------------------
create table if not exists public.enquiries (
  id uuid primary key default gen_random_uuid(),
  reference_id text not null unique,
  full_name text not null,
  email text not null,
  whatsapp text,
  company text,
  service text not null,
  budget text not null default '',
  description text not null,
  status text not null default 'New',
  locale text not null default 'en',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),

  constraint enquiries_reference_id_format
    check (reference_id ~ '^TN-[A-Z0-9-]{4,32}$'),
  constraint enquiries_full_name_length
    check (char_length(btrim(full_name)) between 2 and 100),
  constraint enquiries_email_format
    check (
      char_length(email) <= 160
      and email ~* '^[^@\s]+@[^@\s]+\.[^@\s]{2,}$'
    ),
  constraint enquiries_whatsapp_format
    check (
      whatsapp is null
      or (whatsapp <> '' and whatsapp ~ '^\+?[0-9][0-9 -]{6,20}$')
    ),
  constraint enquiries_company_length
    check (company is null or char_length(company) <= 150),
  constraint enquiries_service_allowed
    check (service in ('billing', 'web', 'webapp', 'mobile', 'ai', 'other')),
  constraint enquiries_budget_allowed
    check (budget in ('', 'small', 'medium', 'large')),
  constraint enquiries_description_length
    check (char_length(btrim(description)) between 10 and 4000),
  constraint enquiries_status_allowed
    check (status in ('New', 'Contacted', 'In Progress', 'Completed', 'Rejected')),
  constraint enquiries_locale_allowed
    check (locale in ('en', 'hi'))
);

comment on table public.enquiries is
  'Project enquiries submitted through the Tech Navira public contact form. Managed only by authorized admins.';

create index if not exists enquiries_created_at_idx
  on public.enquiries (created_at desc);
create index if not exists enquiries_status_idx
  on public.enquiries (status);
create index if not exists enquiries_service_idx
  on public.enquiries (service);
create index if not exists enquiries_email_idx
  on public.enquiries (email);
create index if not exists enquiries_email_created_at_idx
  on public.enquiries (email, created_at desc);

-- ---------------------------------------------------------------------------
-- 2. Admin allowlist
-- ---------------------------------------------------------------------------
create table if not exists public.admin_users (
  user_id uuid primary key references auth.users (id) on delete cascade,
  email text not null,
  created_at timestamptz not null default now()
);

comment on table public.admin_users is
  'Explicit allowlist of Supabase Auth users permitted to access the admin dashboard. Managed via SQL or the Supabase dashboard only.';

create unique index if not exists admin_users_email_lower_idx
  on public.admin_users (lower(email));

-- ---------------------------------------------------------------------------
-- 3. Authorization helper
-- ---------------------------------------------------------------------------
-- Returns true only when the current authenticated user is on the allowlist and
-- the email in their JWT matches the allowlisted email. Security definer lets RLS
-- policies consult the allowlist without granting direct table access.
create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.admin_users a
    where a.user_id = auth.uid()
      and lower(a.email) = lower(coalesce(auth.jwt() ->> 'email', ''))
  );
$$;

revoke all on function public.is_admin() from public;
grant execute on function public.is_admin() to authenticated;

-- ---------------------------------------------------------------------------
-- 4. Triggers
-- ---------------------------------------------------------------------------
create or replace function public.set_updated_at()
returns trigger
language plpgsql
security invoker
set search_path = ''
as $$
begin
  new.updated_at = pg_catalog.now();
  return new;
end;
$$;

drop trigger if exists set_enquiries_updated_at on public.enquiries;
create trigger set_enquiries_updated_at
  before update on public.enquiries
  for each row
  execute function public.set_updated_at();

-- Lightweight database-side spam throttle: at most 5 enquiries per email
-- address in any rolling 10 minute window. Works alongside the API rate limit.
create or replace function public.enforce_enquiry_rate_limit()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  recent_count integer;
begin
  select count(*)
    into recent_count
    from public.enquiries
   where email = new.email
     and created_at > pg_catalog.now() - interval '10 minutes';

  if recent_count >= 5 then
    raise exception 'Too many enquiries from this email address. Please try again later.'
      using errcode = 'P0001';
  end if;

  return new;
end;
$$;

drop trigger if exists enforce_enquiry_rate_limit on public.enquiries;
create trigger enforce_enquiry_rate_limit
  before insert on public.enquiries
  for each row
  execute function public.enforce_enquiry_rate_limit();

revoke all on function public.set_updated_at() from public;
revoke all on function public.enforce_enquiry_rate_limit() from public;

-- ---------------------------------------------------------------------------
-- 5. Row Level Security
-- ---------------------------------------------------------------------------
alter table public.enquiries enable row level security;
alter table public.admin_users enable row level security;

-- Public visitors (anon) and any authenticated user may submit a new enquiry.
-- The request is validated again by CHECK constraints and column-level grants.
drop policy if exists "Public can submit enquiries" on public.enquiries;
create policy "Public can submit enquiries"
  on public.enquiries
  for insert
  to anon, authenticated
  with check (
    status = 'New'
    and char_length(btrim(full_name)) between 2 and 100
    and char_length(email) <= 160
    and email ~* '^[^@\s]+@[^@\s]+\.[^@\s]{2,}$'
    and (
      whatsapp is null
      or (whatsapp <> '' and whatsapp ~ '^\+?[0-9][0-9 -]{6,20}$')
    )
    and (company is null or char_length(company) <= 150)
    and service in ('billing', 'web', 'webapp', 'mobile', 'ai', 'other')
    and budget in ('', 'small', 'medium', 'large')
    and char_length(btrim(description)) between 10 and 4000
    and locale in ('en', 'hi')
  );

-- Only authorized admins can read, update or delete enquiries.
drop policy if exists "Admins can read enquiries" on public.enquiries;
create policy "Admins can read enquiries"
  on public.enquiries
  for select
  to authenticated
  using ((select public.is_admin()));

drop policy if exists "Admins can update enquiries" on public.enquiries;
create policy "Admins can update enquiries"
  on public.enquiries
  for update
  to authenticated
  using ((select public.is_admin()))
  with check ((select public.is_admin()));

drop policy if exists "Admins can delete enquiries" on public.enquiries;
create policy "Admins can delete enquiries"
  on public.enquiries
  for delete
  to authenticated
  using ((select public.is_admin()));

-- Admins may see the allowlist; nobody can modify it through the public API.
drop policy if exists "Admins can read admin allowlist" on public.admin_users;
create policy "Admins can read admin allowlist"
  on public.admin_users
  for select
  to authenticated
  using ((select public.is_admin()));

-- ---------------------------------------------------------------------------
-- 6. Explicit table and column privileges
-- ---------------------------------------------------------------------------
revoke all on table public.enquiries from anon, authenticated;
revoke all on table public.admin_users from anon, authenticated;

-- Public submitters can only insert the allowed content columns. Status,
-- timestamps and the primary key always use their safe defaults. They cannot
-- SELECT, UPDATE or DELETE.
grant insert (
  reference_id,
  full_name,
  email,
  whatsapp,
  company,
  service,
  budget,
  description,
  locale
) on public.enquiries to anon, authenticated;

-- Authenticated users get table privileges, but RLS restricts every operation
-- to allowlisted admins.
grant select, update, delete on public.enquiries to authenticated;
grant select on public.admin_users to authenticated;
