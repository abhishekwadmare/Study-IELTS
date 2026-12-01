-- Study IELTS: Academic by default, and remember the module chosen at sign-up.
-- Run once in Supabase Dashboard -> SQL Editor. Safe to re-run.

-- New accounts default to Academic.
alter table public.profiles alter column module_pref set default 'academic';

-- Accounts created with the old "Not sure yet" option become Academic
-- (they can switch to General Training in their Profile).
update public.profiles set module_pref = 'academic' where module_pref = 'both';

-- Store the choice made on the sign-up form (sent as user metadata).
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
declare v_module text := coalesce(new.raw_user_meta_data ->> 'module_pref', 'academic');
begin
  if v_module not in ('academic', 'general') then
    v_module := 'academic';
  end if;
  insert into public.profiles (id, email, display_name, module_pref)
  values (
    new.id,
    new.email,
    coalesce(nullif(trim(new.raw_user_meta_data ->> 'display_name'), ''), split_part(new.email, '@', 1)),
    v_module
  )
  on conflict (id) do nothing;
  return new;
end $$;

-- Check: everyone should now be 'academic' or 'general'.
select display_name, module_pref from public.profiles order by created_at;
