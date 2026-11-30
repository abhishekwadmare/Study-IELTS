-- Study IELTS: admin-handled password resets and saved notes.
-- Run once in Supabase Dashboard -> SQL Editor. Safe to re-run.

create extension if not exists pgcrypto with schema extensions;

------------------------------------------------------------------------------
-- Password reset requests: a learner asks, the admin sets a new password.
-- (No email needed: Supabase's free email only reaches your own team.)
------------------------------------------------------------------------------
create table if not exists public.password_reset_requests (
  id          bigint generated always as identity primary key,
  user_id     uuid not null references public.profiles (id) on delete cascade,
  email       text not null,
  status      text not null default 'pending' check (status in ('pending', 'done', 'dismissed')),
  created_at  timestamptz not null default now(),
  resolved_at timestamptz
);
create index if not exists password_reset_requests_pending on public.password_reset_requests (status, created_at);

alter table public.password_reset_requests enable row level security;

drop policy if exists "reset requests: admin read" on public.password_reset_requests;
create policy "reset requests: admin read" on public.password_reset_requests for select using (public.is_admin());
drop policy if exists "reset requests: admin update" on public.password_reset_requests;
create policy "reset requests: admin update" on public.password_reset_requests for update using (public.is_admin());

grant select, update on public.password_reset_requests to authenticated;
revoke all on public.password_reset_requests from anon;

-- Called from the "Forgot password?" page (logged out). Never reveals whether the email exists,
-- and keeps at most one pending request per person.
create or replace function public.request_password_reset(p_email text)
returns void language plpgsql security definer set search_path = public as $$
declare v_id uuid; v_email text;
begin
  select id, email into v_id, v_email from public.profiles where lower(email) = lower(trim(p_email)) limit 1;
  if v_id is null then return; end if;
  if exists (select 1 from public.password_reset_requests where user_id = v_id and status = 'pending') then return; end if;
  insert into public.password_reset_requests (user_id, email) values (v_id, v_email);
end $$;

revoke all on function public.request_password_reset(text) from public;
grant execute on function public.request_password_reset(text) to anon, authenticated;

-- Admin only: set a learner's password directly and close their pending request.
create or replace function public.admin_set_password(p_user uuid, p_password text)
returns void language plpgsql security definer set search_path = public, extensions as $$
begin
  if not public.is_admin() then
    raise exception 'Only the admin can reset passwords';
  end if;
  if p_password is null or length(p_password) < 8 then
    raise exception 'The password must be at least 8 characters';
  end if;
  update auth.users
     set encrypted_password = extensions.crypt(p_password, extensions.gen_salt('bf')),
         updated_at = now()
   where id = p_user;
  if not found then
    raise exception 'User not found';
  end if;
  update public.password_reset_requests set status = 'done', resolved_at = now()
   where user_id = p_user and status = 'pending';
end $$;

revoke all on function public.admin_set_password(uuid, text) from public;
grant execute on function public.admin_set_password(uuid, text) to authenticated;

------------------------------------------------------------------------------
-- Notes typed into "Your turn" boxes, saved per learner.
------------------------------------------------------------------------------
create table if not exists public.notes (
  user_id    uuid not null references public.profiles (id) on delete cascade,
  note_id    text not null,
  body       text not null default '',
  updated_at timestamptz not null default now(),
  primary key (user_id, note_id)
);

alter table public.notes enable row level security;

drop policy if exists "notes: read own or admin" on public.notes;
create policy "notes: read own or admin" on public.notes for select using ((user_id = auth.uid() and public.is_approved()) or public.is_admin());
drop policy if exists "notes: insert own" on public.notes;
create policy "notes: insert own" on public.notes for insert with check (user_id = auth.uid() and public.is_approved());
drop policy if exists "notes: update own" on public.notes;
create policy "notes: update own" on public.notes for update using (user_id = auth.uid() and public.is_approved());
drop policy if exists "notes: delete own" on public.notes;
create policy "notes: delete own" on public.notes for delete using (user_id = auth.uid() and public.is_approved());

grant select, insert, update, delete on public.notes to authenticated;
revoke all on public.notes from anon;
