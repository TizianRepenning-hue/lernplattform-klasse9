-- Supabase setup for Lernwerk:
-- Run this file once in Supabase Dashboard -> SQL Editor -> New query.
-- The browser receives only the project's publishable key. Never expose a service_role or secret key.

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  nickname text not null default 'Lernende:r'
    check (char_length(nickname) between 2 and 20),
  points integer not null default 0 check (points >= 0),
  created_at timestamptz not null default now()
);

create table if not exists public.user_progress (
  user_id uuid primary key references auth.users(id) on delete cascade,
  completed_topics text[] not null default '{}'::text[],
  updated_at timestamptz not null default now()
);

create table if not exists public.quiz_awards (
  user_id uuid not null references auth.users(id) on delete cascade,
  award_key text not null check (char_length(award_key) between 1 and 180),
  awarded_at timestamptz not null default now(),
  primary key (user_id, award_key)
);

alter table public.profiles enable row level security;
alter table public.user_progress enable row level security;
alter table public.quiz_awards enable row level security;

-- Remove broad default permissions; explicitly grant only the needed columns/actions.
revoke all on table public.profiles from anon, authenticated;
revoke all on table public.user_progress from anon, authenticated;
revoke all on table public.quiz_awards from anon, authenticated;

-- The public leaderboard can read only id, nickname and points (no email or learning history).
grant select (id, nickname, points) on table public.profiles to anon, authenticated;
-- Users can change only their own nickname; points are changed by the guarded RPC below.
grant update (nickname) on table public.profiles to authenticated;

grant select, insert, update on table public.user_progress to authenticated;

drop policy if exists "Leaderboard names and points are public" on public.profiles;
create policy "Leaderboard names and points are public"
on public.profiles for select
to anon, authenticated
using (true);

drop policy if exists "Users can update their own nickname" on public.profiles;
create policy "Users can update their own nickname"
on public.profiles for update
to authenticated
using ((select auth.uid()) = id)
with check ((select auth.uid()) = id);

drop policy if exists "Users can read their own progress" on public.user_progress;
create policy "Users can read their own progress"
on public.user_progress for select
to authenticated
using ((select auth.uid()) = user_id);

drop policy if exists "Users can insert their own progress" on public.user_progress;
create policy "Users can insert their own progress"
on public.user_progress for insert
to authenticated
with check ((select auth.uid()) = user_id);

drop policy if exists "Users can update their own progress" on public.user_progress;
create policy "Users can update their own progress"
on public.user_progress for update
to authenticated
using ((select auth.uid()) = user_id)
with check ((select auth.uid()) = user_id);

-- Private award ledger: no direct client access. The RPC records each quiz award once.
drop policy if exists "No direct access to quiz award ledger" on public.quiz_awards;
-- RLS stays enabled and no client privileges/policies are granted.

create or replace function public.create_lernwerk_profile()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.profiles (id, nickname)
  values (
    new.id,
    left(coalesce(nullif(trim(new.raw_user_meta_data ->> 'nickname'), ''), 'Lernende:r'), 20)
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

revoke all on function public.create_lernwerk_profile() from public, anon, authenticated;

drop trigger if exists on_lernwerk_user_created on auth.users;
create trigger on_lernwerk_user_created
after insert on auth.users
for each row execute function public.create_lernwerk_profile();

-- Backfill profiles for accounts that existed before this SQL was installed.
insert into public.profiles (id, nickname)
select
  u.id,
  left(coalesce(nullif(trim(u.raw_user_meta_data ->> 'nickname'), ''), 'Lernende:r'), 20)
from auth.users as u
on conflict (id) do nothing;

create or replace function public.award_quiz_point(p_award_key text)
returns integer
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_user_id uuid := auth.uid();
  v_inserted integer := 0;
  v_points integer := 0;
begin
  if v_user_id is null then
    raise exception 'Authentication required';
  end if;

  if p_award_key is null
     or char_length(trim(p_award_key)) < 1
     or char_length(trim(p_award_key)) > 180 then
    raise exception 'Invalid quiz award key';
  end if;

  insert into public.quiz_awards (user_id, award_key)
  values (v_user_id, trim(p_award_key))
  on conflict (user_id, award_key) do nothing;

  get diagnostics v_inserted = row_count;

  if v_inserted = 1 then
    update public.profiles
    set points = points + 1
    where id = v_user_id;
  end if;

  select p.points into v_points
  from public.profiles as p
  where p.id = v_user_id;

  return coalesce(v_points, 0);
end;
$$;

revoke all on function public.award_quiz_point(text) from public, anon, authenticated;
grant execute on function public.award_quiz_point(text) to authenticated;
