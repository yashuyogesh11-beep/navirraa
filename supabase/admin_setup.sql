-- Tech Navira — Authorize the password-only administrator account
--
-- HOW TO USE
-- 1. Create the administrator user first in Supabase Dashboard → Authentication → Users
--    (Add user → tick "Auto Confirm User") or with the Supabase Admin API.
--    Use a private identifier email (for example admin@your-project.invalid) and the
--    administrator password. The website login form never asks for this email; it only
--    asks for the password, and the server reads the identifier from ADMIN_LOGIN_EMAIL.
-- 2. Replace the placeholder email below with that same identifier.
-- 3. Run this SQL in Supabase Dashboard → SQL Editor (or via the Management API).
--
-- This script never stores passwords. Authentication is handled entirely by
-- Supabase Auth. Only users present in public.admin_users can read or manage
-- enquiries, enforced by Row Level Security.

insert into public.admin_users (user_id, email)
select id, lower(email)
from auth.users
where lower(email) = lower('admin@your-project.invalid')
on conflict (user_id) do update
  set email = excluded.email;

-- Verify the allowlist (should return the single authorized administrator).
select a.user_id, a.email, a.created_at
from public.admin_users a
order by a.created_at;

-- Optional: remove an admin's access without deleting their auth account.
-- delete from public.admin_users where lower(email) = lower('admin@your-project.invalid');
