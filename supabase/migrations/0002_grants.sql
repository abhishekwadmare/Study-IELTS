-- Study IELTS: table access for logged-in users.
-- Newer Supabase projects don't grant the Data API roles access to new tables automatically.
-- Row-level security (0001_init.sql) still decides which ROWS each user can see or change;
-- these grants only allow logged-in users to reach the tables at all. Anonymous visitors get nothing.
-- Run once in Supabase Dashboard -> SQL Editor. Safe to re-run.

grant usage on schema public to authenticated;

grant select, insert, update, delete on
  public.profiles,
  public.lesson_progress,
  public.quiz_attempts,
  public.xp_events,
  public.study_days,
  public.self_assessments,
  public.flashcard_state
to authenticated;

grant usage, select on all sequences in schema public to authenticated;

grant execute on function public.is_admin() to authenticated;
grant execute on function public.is_approved() to authenticated;
grant execute on function public.log_study_time(int, date) to authenticated;

-- Make sure anonymous visitors cannot read any app table.
revoke all on
  public.profiles,
  public.lesson_progress,
  public.quiz_attempts,
  public.xp_events,
  public.study_days,
  public.self_assessments,
  public.flashcard_state
from anon;
