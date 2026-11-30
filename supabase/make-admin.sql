-- Run AFTER you have signed up on the site once.
-- Replace the email below with the one you signed up with, then run in Supabase SQL Editor.
-- Matching ignores capital letters and stray spaces.
update public.profiles
set is_admin = true, status = 'approved'
where lower(trim(email)) = lower(trim('YOUR-EMAIL@example.com'));

-- Check: your row should now show status = approved, is_admin = true.
select email, display_name, status, is_admin from public.profiles order by created_at;
