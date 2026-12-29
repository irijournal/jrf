#!/bin/bash
# The local PostgreSQL for the tests of the accounts (see README.md in this folder).
#   database.sh start   starts the cluster, and creates it when it does not exist
#   database.sh new     an empty database with the roles of a Supabase project, the tables of the authentication server
#                       and the migrations of the platform
#   database.sh apply   only the migrations again, after a change
#   database.sh rules   a new database as above, then supabase/tests/rules.sql
# JRF_STAND names the folder with the authentication server (gotrue-bin).
set -o pipefail
ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/../.." && pwd)"
STAND="${JRF_STAND:?Set JRF_STAND to the folder that holds the authentication server}"
BIN="${PG_BIN:-/usr/lib/postgresql/16/bin}" DATA="${PG_DATA:-/var/lib/postgresql/jrftest}" PORT=54329
Q="psql -h 127.0.0.1 -p $PORT -v ON_ERROR_STOP=1 -q"
as() { if [ "$(id -u)" = 0 ]; then runuser -u postgres -- "$@"; else "$@"; fi; }

start() {
  pg_isready -q -h 127.0.0.1 -p $PORT && return
  [ -f "$DATA/PG_VERSION" ] || as "$BIN/initdb" -D "$DATA" -U supabase_admin --auth=trust -E UTF8 --locale=C.UTF-8 >/dev/null || exit 1
  as "$BIN/pg_ctl" -D "$DATA" -o "-p $PORT -c listen_addresses=127.0.0.1" -l "$DATA/log.txt" -w start >/dev/null || exit 1
}
fresh() {
  $Q -U supabase_admin -d template1 -Atc "select pg_terminate_backend(pid) from pg_stat_activity where datname = 'postgres'" >/dev/null
  $Q -U supabase_admin -d template1 -c "drop database if exists postgres" -c "drop role if exists authenticator" -c "create database postgres template template0" || exit 1
  $Q -U supabase_admin -d template1 -c "do \$\$ declare r text; begin foreach r in array array['anon','authenticated','service_role','supabase_auth_admin','supabase_storage_admin','postgres'] loop if exists (select 1 from pg_roles where rolname = r) then execute format('drop owned by %I cascade', r); execute format('drop role %I', r); end if; end loop; end \$\$" || exit 1
  $Q -U supabase_admin -d postgres -f "$ROOT/supabase/tests/roles.sql" || exit 1
  (cd "$STAND" && GOTRUE_JWT_SECRET=only-for-the-migration-of-an-empty-database GOTRUE_DB_DRIVER=postgres DB_NAMESPACE=auth DATABASE_URL="postgres://supabase_auth_admin@127.0.0.1:$PORT/postgres" GOTRUE_SITE_URL=http://127.0.0.1 API_EXTERNAL_URL=http://127.0.0.1 GOTRUE_LOG_LEVEL=error ./gotrue-bin migrate) || exit 1
}
apply() {
  $Q -U postgres -d postgres -c "drop schema if exists app cascade" -c "drop table if exists public.records, public.record_versions, public.backup_snapshots, public.sync_conflicts, public.migration_records, public.migration_batches, public.audit_log, public.sync_metadata, public.devices, public.invitations, public.platform_settings, public.student_enrollments, public.user_roles, public.profiles, public.jrf_cloud_backups cascade" 2>/dev/null
  $Q -U postgres -d postgres -c "do \$\$ declare f record; begin for f in select p.oid::regprocedure as s from pg_proc p where pronamespace = 'public'::regnamespace loop execute 'drop function ' || f.s || ' cascade'; end loop; for f in select policyname as s from pg_policies where schemaname = 'storage' loop execute format('drop policy %I on storage.objects', f.s); end loop; end \$\$" || exit 1
  for f in "$ROOT"/supabase/migrations/*.sql; do $Q -U postgres -d postgres -1 -f "$f" 2>&1 | grep -v "could not be scheduled" | sed "s#^#$(basename "$f"): #" | head -20; done
  $Q -U postgres -d postgres -Atc "select count(*) || ' tables' from pg_class where relnamespace='public'::regnamespace and relkind in ('r','p')" -c "select count(*) || ' functions' from pg_proc where pronamespace in ('public'::regnamespace,'app'::regnamespace)"
}
rules() { $Q -U postgres -d postgres -f "$ROOT/supabase/tests/rules.sql" 2>&1 | sed "s#psql:$ROOT/supabase/tests/##"; }

case "$1" in
  start) start ;;
  new) start; fresh; apply ;;
  apply) start; apply ;;
  rules) start; fresh; apply; rules ;;
  *) sed -n 2,8p "${BASH_SOURCE[0]}" ;;
esac
