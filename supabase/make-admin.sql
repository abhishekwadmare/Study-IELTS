-- Run AFTER you have signed up on the site once.
-- Replace the email below with the one you signed up with, then run in Supabase SQL Editor.
update public.profiles
set is_admin = true, status = 'approved'
where email = 'YOUR-EMAIL@example.com';

-- Check:
select email, display_name, status, is_admin from public.profiles order by created_at;
