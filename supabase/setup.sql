-- Supabase setup for Lernwerk:
-- Run this file once in Supabase Dashboard -> SQL Editor -> New query.
-- The browser receives only the project's publishable key. Never expose a service_role or secret key.

grant usage on schema public to anon, authenticated;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  nickname text not null default 'Lernende:r'
    check (char_length(nickname) between 2 and 20),
  username text,
  points integer not null default 0 check (points >= 0),
  created_at timestamptz not null default now()
);

-- Usernames are unique; legacy profiles may keep username NULL.
alter table public.profiles add column if not exists username text;
create unique index if not exists profiles_username_unique
  on public.profiles (username) where username is not null;

create table if not exists public.user_progress (
  user_id uuid primary key references auth.users(id) on delete cascade,
  completed_topics text[] not null default '{}'::text[],
  updated_at timestamptz not null default now()
);

create table if not exists public.valid_quiz_awards (
  award_key text primary key,
  correct_answer smallint not null default 0 check (correct_answer between 0 and 5)
);
alter table public.valid_quiz_awards enable row level security;
alter table public.valid_quiz_awards add column if not exists correct_answer smallint not null default 0;
revoke all on table public.valid_quiz_awards from public, anon, authenticated;

insert into public.valid_quiz_awards (award_key, correct_answer) values
  ('quiz-g9-Deutsch0', 0),
  ('quiz-g9-Deutsch1', 1),
  ('quiz-g9-Deutsch2', 0),
  ('quiz-g9-Deutsch3', 1),
  ('quiz-g9-Deutsch4', 0),
  ('quiz-g9-Deutsch5', 1),
  ('quiz-g9-Deutsch6', 0),
  ('quiz-g9-Deutsch7', 2),
  ('quiz-g9-Deutsch8', 0),
  ('quiz-g9-Deutsch9', 0),
  ('quiz-g9-Deutsch10', 1),
  ('quiz-g9-Deutsch11', 0),
  ('quiz-g9-Deutsch12', 0),
  ('quiz-g9-Englisch0', 1),
  ('quiz-g9-Englisch1', 1),
  ('quiz-g9-Englisch2', 0),
  ('quiz-g9-Englisch3', 0),
  ('quiz-g9-Englisch4', 1),
  ('quiz-g9-Englisch5', 1),
  ('quiz-g9-Englisch6', 1),
  ('quiz-g9-Französisch / 2. Fremdsprache0', 1),
  ('quiz-g9-Französisch / 2. Fremdsprache1', 2),
  ('quiz-g9-Französisch / 2. Fremdsprache2', 1),
  ('quiz-g9-Französisch / 2. Fremdsprache3', 1),
  ('quiz-g9-Französisch / 2. Fremdsprache4', 0),
  ('quiz-g9-Mathematik0', 1),
  ('quiz-g9-Mathematik1', 2),
  ('quiz-g9-Mathematik2', 0),
  ('quiz-g9-Mathematik3', 1),
  ('quiz-g9-Mathematik4', 1),
  ('quiz-g9-Mathematik5', 0),
  ('quiz-g9-Mathematik6', 1),
  ('quiz-g9-Mathematik7', 1),
  ('quiz-g9-Biologie0', 0),
  ('quiz-g9-Biologie1', 1),
  ('quiz-g9-Biologie2', 0),
  ('quiz-g9-Biologie3', 1),
  ('quiz-g9-Biologie4', 0),
  ('quiz-g9-Biologie5', 0),
  ('quiz-g9-Biologie6', 1),
  ('quiz-g9-Biologie7', 0),
  ('quiz-g9-Chemie0', 0),
  ('quiz-g9-Chemie1', 1),
  ('quiz-g9-Chemie2', 0),
  ('quiz-g9-Chemie3', 0),
  ('quiz-g9-Chemie4', 1),
  ('quiz-g9-Chemie5', 0),
  ('quiz-g9-Physik0', 1),
  ('quiz-g9-Physik1', 2),
  ('quiz-g9-Physik2', 1),
  ('quiz-g9-Physik3', 0),
  ('quiz-g9-Physik4', 0),
  ('quiz-g9-Physik5', 0),
  ('quiz-g9-Geschichte0', 0),
  ('quiz-g9-Geschichte1', 1),
  ('quiz-g9-Geschichte2', 0),
  ('quiz-g9-Geschichte3', 0),
  ('quiz-g9-Geschichte4', 0),
  ('quiz-g9-Geschichte5', 0),
  ('quiz-g9-Erdkunde0', 1),
  ('quiz-g9-Erdkunde1', 0),
  ('quiz-g9-Erdkunde2', 0),
  ('quiz-g9-Erdkunde3', 1),
  ('quiz-g9-Erdkunde4', 0),
  ('quiz-g9-Erdkunde5', 1),
  ('quiz-g9-Politik-Wirtschaft0', 0),
  ('quiz-g9-Politik-Wirtschaft1', 1),
  ('quiz-g9-Politik-Wirtschaft2', 0),
  ('quiz-g9-Politik-Wirtschaft3', 0),
  ('quiz-g9-Musik0', 1),
  ('quiz-g9-Musik1', 0),
  ('quiz-g9-Kunst0', 0),
  ('quiz-g9-Kunst1', 1),
  ('quiz-g9-Informatik0', 0),
  ('quiz-g9-Informatik1', 1),
  ('quiz-g9-Informatik2', 0),
  ('quiz-g9-Informatik3', 0),
  ('quiz-g9-Religion / Werte und Normen0', 1),
  ('quiz-g9-Religion / Werte und Normen1', 1),
  ('quiz-g9-Sport0', 0),
  ('quiz-g9-Sport1', 1),
  ('quiz-g9-Spanisch0', 0),
  ('quiz-g9-Spanisch1', 1),
  ('quiz-g9-Spanisch2', 1),
  ('quiz-g9-Spanisch3', 0),
  ('quiz-g9-Spanisch4', 1),
  ('quiz-g9-Spanisch5', 0),
  ('quiz-g9-Spanisch6', 1),
  ('quiz-g9-Spanisch7', 2),
  ('quiz-g9-Spanisch8', 1),
  ('quiz-g9-Spanisch9', 0),
  ('quiz-g9-Spanisch10', 1),
  ('quiz-g9-Spanisch11', 1),
  ('quiz-g9-Spanisch12', 1),
  ('quiz-g9-Spanisch13', 1),
  ('quiz-g9-Spanisch14', 1),
  ('quiz-g9-Latein0', 0),
  ('quiz-g9-Latein1', 1),
  ('quiz-g9-Latein2', 1),
  ('quiz-g9-Latein3', 0),
  ('quiz-g9-Wirtschaft & Verbraucherbildung0', 0),
  ('quiz-g9-Wirtschaft & Verbraucherbildung1', 0),
  ('quiz-g9-Wirtschaft & Verbraucherbildung2', 0),
  ('quiz-g9-Wirtschaft & Verbraucherbildung3', 0),
  ('quiz-g9-Medienbildung0', 0),
  ('quiz-g9-Medienbildung1', 1),
  ('quiz-g9-Medienbildung2', 0),
  ('quiz-g9-Medienbildung3', 0),
  ('quiz-g7-Mathe0', 1),
  ('quiz-g7-Deutsch0', 1),
  ('quiz-g7-Englisch0', 1),
  ('quiz-g7-Biologie0', 0),
  ('quiz-g7-Erdkunde0', 0),
  ('quiz-g7-Geschichte0', 0),
  ('quiz-g7-Chemie0', 0),
  ('quiz-g7-Physik0', 1),
  ('quiz-g7-Politik & Werte0', 0),
  ('quiz-g7-Kunst & Musik0', 0),
  ('quiz-g7-Spanisch0', 1),
  ('quiz-g7-Spanisch1', 0),
  ('quiz-g7-Spanisch2', 1),
  ('quiz-g7-Spanisch3', 1),
  ('quiz-g7-Spanisch4', 1),
  ('quiz-g7-Spanisch5', 0),
  ('quiz-g7-Spanisch6', 1),
  ('quiz-g7-Spanisch7', 1),
  ('quiz-g7-Spanisch8', 0),
  ('quiz-g7-Spanisch9', 0),
  ('quiz-g7-Deutsch – Rechtschreibung0', 1),
  ('quiz-g7-Deutsch – Rechtschreibung1', 1),
  ('quiz-g7-Deutsch – Rechtschreibung2', 1),
  ('quiz-g7-Deutsch – Rechtschreibung3', 0),
  ('quiz-g7-Deutsch – Rechtschreibung4', 0),
  ('quiz-g7-Deutsch – Rechtschreibung5', 1),
  ('quiz-g7-Deutsch – Rechtschreibung6', 0),
  ('quiz-g7-Deutsch – Rechtschreibung7', 0),
  ('quiz-g7-Deutsch – Rechtschreibung8', 0),
  ('quiz-g7-Deutsch – Rechtschreibung9', 1),
  ('quiz-g7-Deutsch – Rechtschreibung10', 0),
  ('quiz-g7-Deutsch – Rechtschreibung11', 0)
on conflict (award_key) do update
set correct_answer = excluded.correct_answer;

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
revoke all on table public.profiles from public, anon, authenticated;
revoke all on table public.user_progress from public, anon, authenticated;
revoke all on table public.quiz_awards from public, anon, authenticated;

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
  insert into public.profiles (id, nickname, username)
  values (
    new.id,
    left(coalesce(nullif(trim(new.raw_user_meta_data ->> 'nickname'), ''), 'Lernende:r'), 20),
    nullif(lower(trim(new.raw_user_meta_data ->> 'username')), '')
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
insert into public.profiles (id, nickname, username)
select
  u.id,
  left(coalesce(nullif(trim(u.raw_user_meta_data ->> 'nickname'), ''), 'Lernende:r'), 20),
  nullif(lower(trim(u.raw_user_meta_data ->> 'username')), '')
from auth.users as u
on conflict (id) do nothing;

drop function if exists public.award_quiz_point(text);

create or replace function public.award_quiz_point(
  p_award_key text,
  p_selected_answer integer
)
returns integer
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_user_id uuid := auth.uid();
  v_inserted integer := 0;
  v_points integer := 0;
  v_correct_answer smallint;
begin
  if v_user_id is null then
    raise exception 'Authentication required';
  end if;

  if p_award_key is null
     or char_length(trim(p_award_key)) < 1
     or char_length(trim(p_award_key)) > 180 then
    raise exception 'Invalid quiz award key';
  end if;

  select v.correct_answer into v_correct_answer
  from public.valid_quiz_awards as v
  where v.award_key = trim(p_award_key);

  if not found then
    raise exception 'Unknown quiz award';
  end if;

  if p_selected_answer is distinct from v_correct_answer then
    raise exception 'Incorrect quiz response';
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

revoke all on function public.award_quiz_point(text, integer) from public, anon, authenticated;
grant execute on function public.award_quiz_point(text, integer) to authenticated;
