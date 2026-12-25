-- Safe additive cloud storage for ctrl + JRF.
-- Deliberately does not alter the existing profiles/notes/bookmarks/progress tables.
-- Each signed-in user can read and write only their own complete backup.
create table if not exists public.jrf_cloud_backups (
  user_id uuid not null references auth.users(id) on delete cascade,
  workspace text not null default 'personal'
    check (workspace in ('personal', 'student')),
  payload jsonb not null,
  schema_version integer not null default 1 check (schema_version = 1),
  revision bigint not null default 1 check (revision > 0),
  updated_at timestamptz not null default now(),
  primary key (user_id, workspace)
);

alter table public.jrf_cloud_backups enable row level security;
alter table public.jrf_cloud_backups force row level security;

revoke all on table public.jrf_cloud_backups from anon, public;
grant select, insert, update, delete on table public.jrf_cloud_backups to authenticated;

drop policy if exists jrf_backup_select_own on public.jrf_cloud_backups;
create policy jrf_backup_select_own
  on public.jrf_cloud_backups for select to authenticated
  using (user_id = (select auth.uid()));

drop policy if exists jrf_backup_insert_own on public.jrf_cloud_backups;
create policy jrf_backup_insert_own
  on public.jrf_cloud_backups for insert to authenticated
  with check (user_id = (select auth.uid()));

drop policy if exists jrf_backup_update_own on public.jrf_cloud_backups;
create policy jrf_backup_update_own
  on public.jrf_cloud_backups for update to authenticated
  using (user_id = (select auth.uid()))
  with check (user_id = (select auth.uid()));

drop policy if exists jrf_backup_delete_own on public.jrf_cloud_backups;
create policy jrf_backup_delete_own
  on public.jrf_cloud_backups for delete to authenticated
  using (user_id = (select auth.uid()));

comment on table public.jrf_cloud_backups is
  'Private per-user JSON backup for ctrl + JRF; excludes local account registry and PIN hashes.';
