-- Tech Navira — Authorize the two admin accounts
--
-- HOW TO USE
-- 1. Create both admin users first in Supabase Dashboard → Authentication → Users
--    (Add user → tick "Auto Confirm User") or with the Supabase Admin API.
-- 2. Replace the two placeholder emails below with the real admin emails.
-- 3. Run this SQL in Supabase Dashboard → SQL Editor (or via the Management API).
--
-- This script never stores passwords. Authentication is handled entirely by
-- Supabase Auth. Only users present in public.admin_users can read or manage
-- enquiries, enforced by Row Level Security.

insert into public.admin_users (user_id, email)
select id, lower(email)
from auth.users
where lower(email) in (
  lower('owner@example.com'),      -- replace with Website Owner admin email
  lower('cofounder@example.com')   -- replace with Co-founder admin email
)
on conflict (user_id) do update
  set email = excluded.email;

-- Verify the allowlist (should return exactly the two authorized admins).
select a.user_id, a.email, a.created_at
from public.admin_users a
order by a.created_at;

-- Optional: remove an admin's access without deleting their auth account.
-- delete from public.admin_users where lower(email) = lower('someone@example.com');
