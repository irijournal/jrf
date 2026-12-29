-- ctrl + JRF, central database. Part 1 of 4: tables and row level security.
--
-- One account has one workspace. A workspace is a set of records; every record belongs to exactly one user_id and
-- carries a version, the number of the change that wrote it, the device and the time. The six content tables of the
-- plan (study_progress, bookmarks, notes, saved_questions, test_attempts, user_preferences) are partitions of one
-- table, so that they share the same columns, the same rules and the same synchronisation.
--
-- Nothing here can be written through the API directly. Every change goes through the functions of parts 2 to 4,
-- which check the account, the device and the version. Reading is limited to the owner of the record by row level
-- security, in the database itself and not in the browser.

create schema if not exists app;
revoke all on schema app from public;

-- ---------------------------------------------------------------- people
create table public.profiles (
  user_id uuid primary key references auth.users (id) on delete cascade,
  display_name text not null default '' check (char_length(display_name) <= 80),
  email text not null default '',
  status text not null default 'pending' check (status in ('pending', 'active', 'paused', 'leaving')),
  leave_at timestamptz,                                  -- the day on which a requested deletion is carried out
  leave_by uuid,                                         -- who asked for it; only the person can take back a request of their own
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  last_seen_at timestamptz
);
comment on table public.profiles is 'One row per account: name, address and state of the account.';

create table public.user_roles (
  user_id uuid not null references auth.users (id) on delete cascade,
  role text not null check (role in ('owner', 'student')),
  granted_at timestamptz not null default now(),
  granted_by uuid,
  primary key (user_id, role)
);
comment on table public.user_roles is 'Owner or student. The owner role is given only by app.make_owner in the SQL editor, never through the API.';

create sequence app.student_numbers;
create table public.student_enrollments (
  user_id uuid primary key references auth.users (id) on delete cascade,
  student_no text not null unique default 'S-' || lpad(nextval('app.student_numbers')::text, 3, '0'),
  cohort text not null default '' check (char_length(cohort) <= 80),
  note text not null default '' check (char_length(note) <= 2000),          -- seen by the owner only
  enrolled_at timestamptz not null default now(),
  enrolled_by uuid,
  ended_at timestamptz
);

create table public.invitations (
  id uuid primary key default gen_random_uuid(),
  code_hash text not null unique,                        -- the code itself is shown once and is not stored
  email text not null default '',                        -- when given, only this address can use the invitation
  display_name text not null default '',
  cohort text not null default '',
  created_by uuid not null,
  created_at timestamptz not null default now(),
  expires_at timestamptz not null,
  used_by uuid,
  used_at timestamptz,
  revoked_at timestamptz
);

create table public.platform_settings (
  id boolean primary key default true check (id),
  registration text not null default 'approval' check (registration in ('invitation', 'approval', 'open')),
  time_zone text not null default 'Asia/Kolkata',
  keep_daily integer not null default 30 check (keep_daily between 7 and 366),
  keep_weekly integer not null default 26 check (keep_weekly between 0 and 260),
  keep_history integer not null default 90 check (keep_history between 7 and 730),        -- days
  leave_days integer not null default 30 check (leave_days between 0 and 180),
  max_records integer not null default 80000,            -- for one workspace; a guard against misuse, not a quota
  updated_at timestamptz not null default now(),
  updated_by uuid
);
insert into public.platform_settings (id) values (true) on conflict do nothing;

-- ---------------------------------------------------------------- devices and state of synchronisation
create table public.devices (
  user_id uuid not null references auth.users (id) on delete cascade,
  id uuid not null,                                      -- made by the browser at its first start
  name text not null default '' check (char_length(name) <= 80),
  platform text not null default '' check (char_length(platform) <= 80),
  session_id uuid,
  created_at timestamptz not null default now(),
  last_seen_at timestamptz not null default now(),
  last_sync_at timestamptz,
  last_rev bigint not null default 0,
  signed_out_at timestamptz,
  revoked_at timestamptz,
  primary key (user_id, id)
);
create table app.closed_sessions (                       -- sessions ended from another device; refused at once
  session_id uuid primary key,
  user_id uuid not null,
  closed_at timestamptz not null default now()
);

-- Answers to parcels of changes. A device that did not hear the answer sends the same parcel again and receives the same answer.
create table app.pushes (
  user_id uuid not null references auth.users (id) on delete cascade,
  id uuid not null,                                      -- made by the browser for each parcel
  results jsonb not null,
  at timestamptz not null default now(),
  primary key (user_id, id)
);

create table public.sync_metadata (
  user_id uuid primary key references auth.users (id) on delete cascade,
  rev bigint not null default 0,                         -- number of the last change in this workspace
  snapshot_rev bigint not null default 0,                -- change number covered by the newest snapshot
  epoch integer not null default 1,                      -- raised after the database itself was restored from a copy
  changed_at timestamptz,
  changed_by uuid
);

-- ---------------------------------------------------------------- the workspace
create table public.records (
  collection text not null,
  user_id uuid not null references auth.users (id) on delete cascade,
  kind text not null check (kind ~ '^[a-z][a-z0-9-]{0,39}$'),
  key text not null check (char_length(key) between 1 and 300),
  data jsonb,                                            -- empty once the record is deleted
  version integer not null default 1,
  rev bigint not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  device_id uuid,
  deleted_at timestamptz,
  primary key (collection, user_id, kind, key)
) partition by list (collection);
create table public.study_progress partition of public.records for values in ('study_progress');
create table public.bookmarks partition of public.records for values in ('bookmarks');
create table public.notes partition of public.records for values in ('notes');
create table public.saved_questions partition of public.records for values in ('saved_questions');
create table public.test_attempts partition of public.records for values in ('test_attempts');
create table public.user_preferences partition of public.records for values in ('user_preferences');
create index records_change on public.records (user_id, rev, collection, kind, key);
comment on table public.study_progress is 'Topics, reading, answers, flashcards, memory, daily log, lectures, plan.';
comment on table public.bookmarks is 'Marked passages, the revision vault and the state of books in the source library.';
comment on table public.notes is 'Notes on topics and questions, highlights, memory aids, lessons, arguments and maps.';
comment on table public.saved_questions is 'Bookmarked questions, collections, the error notebook, own flashcards and imported papers.';
comment on table public.test_attempts is 'Mock examinations with their answers, and a paper or practice set in progress.';
comment on table public.user_preferences is 'Theme, typeface, reading and study preferences, profile and layout.';

-- Earlier versions: those a snapshot still needs, and the history of notes and saved questions
create table public.record_versions (
  user_id uuid not null references auth.users (id) on delete cascade,
  collection text not null,
  kind text not null,
  key text not null,
  rev bigint not null,
  until_rev bigint not null,                             -- the change that replaced this version
  version integer not null,
  data jsonb,
  updated_at timestamptz not null,
  device_id uuid,
  saved_at timestamptz not null default now(),
  primary key (user_id, collection, kind, key, rev)
);
create index record_versions_span on public.record_versions (user_id, rev, until_rev);

create table public.backup_snapshots (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  rev bigint not null,
  kind text not null check (kind in ('daily', 'manual', 'before-restore', 'before-move', 'before-import')),
  label text not null default '' check (char_length(label) <= 120),
  counts jsonb not null default '{}',
  bytes bigint not null default 0,
  created_at timestamptz not null default now(),
  device_id uuid,
  created_by uuid
);
create index backup_snapshots_user on public.backup_snapshots (user_id, created_at desc);
create index backup_snapshots_rev on public.backup_snapshots (user_id, rev);

create table public.sync_conflicts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  collection text not null,
  kind text not null,
  key text not null,
  other jsonb not null,                                  -- the edit that is not in use at present
  other_device uuid,
  created_at timestamptz not null default now(),
  resolved_at timestamptz,
  resolution text check (resolution in ('kept', 'other', 'both'))
);
create index sync_conflicts_open on public.sync_conflicts (user_id) where resolved_at is null;

-- ---------------------------------------------------------------- moving existing browser data
create table public.migration_batches (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  device_id uuid not null,
  state text not null default 'reading' check (state in ('reading', 'merged', 'verified', 'undone')),
  counts jsonb not null default '{}',
  result jsonb not null default '{}',
  snapshot_id uuid,
  created_at timestamptz not null default now(),
  finished_at timestamptz
);
create table public.migration_records (                  -- each device's data as it was, before anything is merged
  batch_id uuid not null references public.migration_batches (id) on delete cascade,
  user_id uuid not null references auth.users (id) on delete cascade,
  collection text not null,
  kind text not null,
  key text not null,
  data jsonb not null,
  primary key (batch_id, collection, kind, key)
);

-- ---------------------------------------------------------------- audit trail
create table public.audit_log (
  id bigint generated always as identity primary key,
  at timestamptz not null default now(),
  actor uuid,
  subject uuid,                                          -- the account concerned
  action text not null check (char_length(action) <= 60),
  detail jsonb not null default '{}'
);
create index audit_log_subject on public.audit_log (subject, id desc);

-- ---------------------------------------------------------------- who is asking
create function app.session_id() returns uuid language sql stable set search_path = '' as $$
  select nullif(coalesce(nullif(current_setting('request.jwt.claims', true), ''), '{}')::jsonb ->> 'session_id', '')::uuid
$$;
-- The signed-in account, or nothing at all once this session has been ended from another device
create function app.uid() returns uuid language sql stable security definer set search_path = '' as $$
  select nullif(coalesce(nullif(current_setting('request.jwt.claims', true), ''), '{}')::jsonb ->> 'sub', '')::uuid
  where not exists (select 1 from app.closed_sessions where session_id = app.session_id())
$$;
create function app.is_owner() returns boolean language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.user_roles r join public.profiles p using (user_id)
                 where r.user_id = app.uid() and r.role = 'owner' and p.status = 'active')
$$;

-- ---------------------------------------------------------------- row level security
do $$
declare t text;
begin
  foreach t in array array['profiles', 'user_roles', 'student_enrollments', 'invitations', 'platform_settings', 'devices',
    'sync_metadata', 'records', 'study_progress', 'bookmarks', 'notes', 'saved_questions', 'test_attempts', 'user_preferences',
    'record_versions', 'backup_snapshots', 'sync_conflicts', 'migration_batches', 'migration_records', 'audit_log'] loop
    execute format('alter table public.%I enable row level security', t);
    execute format('revoke all on public.%I from public, anon, authenticated', t);
  end loop;
  -- personal tables: the person's own rows, for reading only
  foreach t in array array['profiles', 'user_roles', 'devices', 'sync_metadata', 'records', 'study_progress', 'bookmarks', 'notes',
    'saved_questions', 'test_attempts', 'user_preferences', 'record_versions', 'backup_snapshots', 'sync_conflicts',
    'migration_batches', 'migration_records'] loop
    execute format('grant select on public.%I to authenticated', t);
    execute format('create policy own_rows on public.%I for select to authenticated using (user_id = (select app.uid()))', t);
  end loop;
  -- management tables: the owner, for reading only
  foreach t in array array['profiles', 'user_roles', 'student_enrollments', 'invitations', 'audit_log'] loop
    execute format('grant select on public.%I to authenticated', t);
    execute format('create policy owner_reads on public.%I for select to authenticated using ((select app.is_owner()))', t);
  end loop;
end $$;
create policy own_history on public.audit_log for select to authenticated using (subject = (select app.uid()));
grant select on public.platform_settings to authenticated;
create policy everyone_reads on public.platform_settings for select to authenticated using (true);

grant usage on schema app to authenticated;
revoke all on all functions in schema app from public, anon, authenticated;
grant execute on function app.uid(), app.session_id(), app.is_owner() to authenticated;
alter default privileges in schema app revoke execute on functions from public;

-- A device listens to one small row and fetches what has changed when its number moves
do $$
begin
  if exists (select 1 from pg_publication where pubname = 'supabase_realtime') then
    alter publication supabase_realtime add table public.sync_metadata;
  end if;
end $$;
