-- Study IELTS: initial schema.
-- Run once in Supabase Dashboard -> SQL Editor -> New query -> paste -> Run.
-- Safe to re-run: every object is created with "if not exists" / "or replace".

------------------------------------------------------------------------------
-- Profiles: one row per auth user, created automatically on sign-up.
------------------------------------------------------------------------------
do $$ begin
  create type public.account_status as enum ('pending', 'approved', 'rejected');
exception when duplicate_object then null; end $$;

create table if not exists public.profiles (
  id                 uuid primary key references auth.users (id) on delete cascade,
  email              text not null,
  display_name       text not null default '',
  status             public.account_status not null default 'pending',
  is_admin           boolean not null default false,
  module_pref        text not null default 'both' check (module_pref in ('academic', 'general', 'both')),
  daily_goal_minutes int not null default 20 check (daily_goal_minutes between 5 and 240),
  created_at         timestamptz not null default now(),
  approved_at        timestamptz
);

create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, email, display_name)
  values (new.id, new.email, coalesce(nullif(trim(new.raw_user_meta_data ->> 'display_name'), ''), split_part(new.email, '@', 1)))
  on conflict (id) do nothing;
  return new;
end $$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- Helpers used by policies. security definer so they can read profiles without recursion.
create or replace function public.is_admin()
returns boolean language sql stable security definer set search_path = public as $$
  select coalesce((select is_admin from public.profiles where id = auth.uid()), false)
$$;

create or replace function public.is_approved()
returns boolean language sql stable security definer set search_path = public as $$
  select coalesce((select status = 'approved' from public.profiles where id = auth.uid()), false)
$$;

-- Learners may edit their own name/preferences but never their status or admin flag.
create or replace function public.protect_profile_fields()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  if auth.uid() is not null and not public.is_admin() then
    if new.status is distinct from old.status
       or new.is_admin is distinct from old.is_admin
       or new.email is distinct from old.email
       or new.approved_at is distinct from old.approved_at then
      raise exception 'Only an admin can change account status';
    end if;
  end if;
  if new.status = 'approved' and old.status is distinct from 'approved' then
    new.approved_at := now();
  end if;
  return new;
end $$;

drop trigger if exists protect_profile_fields on public.profiles;
create trigger protect_profile_fields
  before update on public.profiles
  for each row execute function public.protect_profile_fields();

alter table public.profiles enable row level security;

drop policy if exists "profiles: read own or admin" on public.profiles;
create policy "profiles: read own or admin" on public.profiles
  for select using (id = auth.uid() or public.is_admin());

drop policy if exists "profiles: update own or admin" on public.profiles;
create policy "profiles: update own or admin" on public.profiles
  for update using (id = auth.uid() or public.is_admin());

drop policy if exists "profiles: admin delete" on public.profiles;
create policy "profiles: admin delete" on public.profiles
  for delete using (public.is_admin());

------------------------------------------------------------------------------
-- Learning data. Approved learners read/write their own rows; admin reads all.
------------------------------------------------------------------------------
create table if not exists public.lesson_progress (
  user_id      uuid not null references public.profiles (id) on delete cascade,
  lesson_id    text not null,
  status       text not null default 'started' check (status in ('started', 'completed')),
  updated_at   timestamptz not null default now(),
  completed_at timestamptz,
  primary key (user_id, lesson_id)
);

create table if not exists public.quiz_attempts (
  id         bigint generated always as identity primary key,
  user_id    uuid not null references public.profiles (id) on delete cascade,
  quiz_id    text not null,
  score      int not null,
  max_score  int not null,
  answers    jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);
create index if not exists quiz_attempts_user_quiz on public.quiz_attempts (user_id, quiz_id);

create table if not exists public.xp_events (
  id         bigint generated always as identity primary key,
  user_id    uuid not null references public.profiles (id) on delete cascade,
  amount     int not null check (amount between 0 and 1000),
  source     text not null,          -- 'lesson' | 'quiz' | 'perfect' | 'test' | ...
  ref        text not null,          -- lesson / quiz id
  created_at timestamptz not null default now(),
  unique (user_id, source, ref)      -- XP for each lesson/quiz is earned once
);

create table if not exists public.study_days (
  user_id uuid not null references public.profiles (id) on delete cascade,
  day     date not null,
  seconds int not null default 0,
  primary key (user_id, day)
);

create table if not exists public.self_assessments (
  id         bigint generated always as identity primary key,
  user_id    uuid not null references public.profiles (id) on delete cascade,
  task_id    text not null,
  response   text not null default '',
  checklist  jsonb not null default '{}'::jsonb,
  band       numeric(2, 1),
  created_at timestamptz not null default now()
);

create table if not exists public.flashcard_state (
  user_id  uuid not null references public.profiles (id) on delete cascade,
  card_id  text not null,
  ease     real not null default 2.5,
  interval int not null default 0,
  reps     int not null default 0,
  due_at   timestamptz not null default now(),
  primary key (user_id, card_id)
);

do $$
declare t text;
begin
  foreach t in array array['lesson_progress', 'quiz_attempts', 'xp_events', 'study_days', 'self_assessments', 'flashcard_state'] loop
    execute format('alter table public.%I enable row level security', t);
    execute format('drop policy if exists "%s: read own or admin" on public.%I', t, t);
    execute format('create policy "%s: read own or admin" on public.%I for select using ((user_id = auth.uid() and public.is_approved()) or public.is_admin())', t, t);
    execute format('drop policy if exists "%s: insert own" on public.%I', t, t);
    execute format('create policy "%s: insert own" on public.%I for insert with check (user_id = auth.uid() and public.is_approved())', t, t);
    execute format('drop policy if exists "%s: update own" on public.%I', t, t);
    execute format('create policy "%s: update own" on public.%I for update using (user_id = auth.uid() and public.is_approved())', t, t);
    execute format('drop policy if exists "%s: delete own" on public.%I', t, t);
    execute format('create policy "%s: delete own" on public.%I for delete using (user_id = auth.uid() and public.is_approved())', t, t);
  end loop;
end $$;

-- Adds study time to today's row atomically (used for the daily goal ring and streak).
create or replace function public.log_study_time(p_seconds int, p_day date default current_date)
returns void language plpgsql security invoker set search_path = public as $$
begin
  if p_seconds <= 0 or p_seconds > 3600 then return; end if;
  insert into public.study_days (user_id, day, seconds)
  values (auth.uid(), p_day, p_seconds)
  on conflict (user_id, day) do update set seconds = public.study_days.seconds + excluded.seconds;
end $$;

------------------------------------------------------------------------------
-- Media storage: private bucket, readable only by approved users (signed URLs).
------------------------------------------------------------------------------
insert into storage.buckets (id, name, public, file_size_limit)
values ('media', 'media', false, 52428800)
on conflict (id) do update set public = false;

drop policy if exists "media: approved users read" on storage.objects;
create policy "media: approved users read" on storage.objects
  for select using (bucket_id = 'media' and (public.is_approved() or public.is_admin()));

drop policy if exists "media: admin write" on storage.objects;
create policy "media: admin write" on storage.objects
  for insert with check (bucket_id = 'media' and public.is_admin());

drop policy if exists "media: admin update" on storage.objects;
create policy "media: admin update" on storage.objects
  for update using (bucket_id = 'media' and public.is_admin());

drop policy if exists "media: admin delete" on storage.objects;
create policy "media: admin delete" on storage.objects
  for delete using (bucket_id = 'media' and public.is_admin());
