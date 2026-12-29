-- Rules of the central database, checked with real roles and real policies. Run on an empty test database only:
--   psql -v ON_ERROR_STOP=1 -f supabase/tests/rules.sql
-- Every block acts as a signed-in account the way the interface does: the role `authenticated` plus the claims of a
-- token. The file changes nothing that remains: it ends with a rollback.
\set QUIET on
\pset format unaligned
\pset tuples_only on
set client_min_messages = notice;
begin;
create schema t;
grant usage on schema t to authenticated, anon;

create table t.people (name text primary key, id uuid not null default gen_random_uuid(), session uuid not null default gen_random_uuid(), device uuid not null default gen_random_uuid());
grant select on t.people to authenticated, anon;
insert into t.people (name) values ('owner'), ('asha'), ('ravi'), ('guest'), ('asha-phone');
update t.people set id = (select id from t.people where name = 'asha') where name = 'asha-phone';
insert into auth.users (instance_id, id, aud, role, email, email_confirmed_at, raw_user_meta_data, created_at, updated_at)
  select '00000000-0000-0000-0000-000000000000', id, 'authenticated', 'authenticated', name || '@example.org', case when name <> 'guest' then now() end, jsonb_build_object('full_name', initcap(name)), now(), now()
  from t.people where name <> 'asha-phone';
insert into auth.sessions (id, user_id, created_at, updated_at) select session, id, now(), now() from t.people;

create function t.be(p text) returns void language plpgsql as $$
declare v t.people;
begin
  select * into v from t.people where name = p;
  perform set_config('request.jwt.claims', jsonb_build_object('sub', v.id, 'role', 'authenticated', 'session_id', v.session)::text, true);
  perform set_config('role', 'authenticated', true);
end $$;
create function t.dev(p text) returns uuid language sql stable as $$ select device from t.people where name = p $$;
create function t.is(a anyelement, b anyelement, what text) returns void language plpgsql as $$
begin if a is distinct from b then raise exception '%: expected %, found %', what, b, a; end if; end $$;
-- the statement must fail, and its message must contain the given words
create function t.fails(p_sql text, p_with text, what text) returns void language plpgsql as $$
begin
  begin execute p_sql;
  exception when others then
    if position(p_with in sqlerrm) = 0 then raise exception '%: failed with "%" instead of "%"', what, sqlerrm, p_with; end if;
    return;
  end;
  raise exception '%: was allowed', what;
end $$;
create function t.push(p text, variadic p_changes jsonb[]) returns jsonb language plpgsql as $$
begin perform t.be(p); return public.sync_push(t.dev(p), to_jsonb(p_changes)) -> 'results'; end $$;
create function t.c(c text, k text, i text, b integer, d jsonb, x jsonb default null) returns jsonb language sql as $$
  select jsonb_strip_nulls(jsonb_build_object('c', c, 'k', k, 'i', i, 'b', b, 'x', x)) || jsonb_build_object('d', d) $$;
grant execute on all functions in schema t to authenticated, anon;

-- ---------------------------------------------------------------- registration and roles
do $$
declare r jsonb; code text;
begin
  perform t.be('owner'); r := public.open_session(t.dev('owner'), 'Laptop', 'Chrome on Windows');
  perform t.is(r ->> 'status', 'pending', 'a new account waits');
  perform t.fails(format('select public.sync_push(%L, ''[]'')', t.dev('owner')), 'account-pending', 'a waiting account cannot store anything');
  perform t.fails(format('select public.sync_pull(%L, 0)', t.dev('owner')), 'account-pending', 'a waiting account cannot read anything');
  perform t.fails('select app.make_owner(''owner@example.org'')', 'permission denied', 'nobody can appoint themselves owner');
  perform t.fails(format('insert into public.user_roles (user_id, role) values (%L, ''owner'')', app.uid()), 'permission denied', 'the table of roles is closed');
  perform t.fails('update public.profiles set status = ''active''', 'permission denied', 'nobody can activate themselves');
  perform t.fails(format('select public.owner_students(%L)', t.dev('owner')), 'account-pending', 'management is closed to a waiting account');
  reset role;
  perform app.make_owner('OWNER@example.org');
  perform t.be('owner'); r := public.open_session(t.dev('owner'), 'Laptop', 'Chrome on Windows');
  perform t.is(r ->> 'role', 'owner', 'the owner appointed in the SQL editor');
  perform t.is(r ->> 'status', 'active', 'the owner is active');
  perform t.is(r ->> 'name', 'Owner', 'the name comes from the sign-in');

  -- an address that has not been confirmed gets nothing
  perform t.be('guest'); perform t.fails(format('select public.open_session(%L)', t.dev('guest')), 'email-unconfirmed', 'an unconfirmed address is refused');

  -- invitation by code
  perform t.be('owner'); r := public.owner_invite(t.dev('owner'), '', 'Asha K', 'Batch A', 7); code := r ->> 'code';
  perform t.is(length(code), 14, 'the code has twelve signs in three groups');
  perform t.is((select count(*) from public.invitations where code_hash = code or code_hash = replace(code, '-', '')), 0::bigint, 'the code itself is not stored');
  perform t.be('asha'); r := public.open_session(t.dev('asha'), 'Laptop', '', 'WRONG-CODE-0000');
  perform t.is(r ->> 'invitation', 'invalid', 'a wrong code is refused'); perform t.is(r ->> 'status', 'pending', 'and admits nobody');
  r := public.open_session(t.dev('asha'), 'Laptop', '', lower(code));
  perform t.is(r ->> 'status', 'active', 'the right code admits'); perform t.is(r ->> 'role', 'student', 'as a student'); perform t.is(r ->> 'cohort', 'Batch A', 'with the cohort');
  perform t.is(left(r ->> 'student_no', 2), 'S-', 'with a number');
  perform t.be('ravi'); r := public.open_session(t.dev('ravi'), 'Phone', '', code);
  perform t.is(r ->> 'status', 'pending', 'a code works once');

  -- a withdrawn invitation, then admission by the owner
  perform t.be('owner'); r := public.owner_invite(t.dev('owner'), 'ravi@example.org', '', '', 7); perform public.owner_withdraw_invitation(t.dev('owner'), (r ->> 'id')::uuid);
  perform t.be('ravi'); perform t.is(public.open_session(t.dev('ravi'), 'Phone', '', r ->> 'code') ->> 'status', 'pending', 'a withdrawn invitation admits nobody');
  perform t.fails(format('select public.owner_set_status(%L, %L, ''active'')', t.dev('ravi'), app.uid()), 'account-pending', 'a waiting account cannot admit itself');
  perform t.be('owner'); perform public.owner_set_status(t.dev('owner'), (select id from t.people where name = 'ravi'), 'active');
  perform t.be('ravi'); perform t.is(public.open_session(t.dev('ravi'), 'Phone') ->> 'status', 'active', 'the owner can admit');
  raise notice 'ok  registration, invitations and roles';
end $$;

-- ---------------------------------------------------------------- separation of accounts
do $$
declare r jsonb; tab text; n bigint; v_other uuid;
begin
  perform t.push('asha', t.c('notes', 'note', 'h1-src', 0, '"Private words of Asha"'), t.c('study_progress', 'day', to_char(current_date, 'YYYY-MM-DD'), 0, '{"q": 10, "c": 7, "act": {"read": 12.5}}'), t.c('study_progress', 'topic', 'h1-src', 0, '{"st": 2}'));
  perform t.push('ravi', t.c('notes', 'note', 'h1-src', 0, '"Private words of Ravi"'));
  perform t.push('owner', t.c('notes', 'note', 'h1-src', 0, '"Private words of the owner"'));
  foreach tab in array array['records', 'notes', 'study_progress', 'bookmarks', 'saved_questions', 'test_attempts', 'user_preferences', 'record_versions', 'backup_snapshots', 'sync_conflicts', 'sync_metadata', 'devices', 'migration_batches', 'migration_records'] loop
    perform t.be('ravi');
    execute format('select count(*) from public.%I where user_id <> %L', tab, app.uid()) into n; perform t.is(n, 0::bigint, 'Ravi reads another row of ' || tab);
    perform t.be('owner');
    execute format('select count(*) from public.%I where user_id <> %L', tab, app.uid()) into n; perform t.is(n, 0::bigint, 'the owner reads another row of ' || tab || ' past the management functions');
  end loop;
  foreach tab in array array['profiles', 'user_roles', 'student_enrollments', 'invitations', 'platform_settings', 'devices', 'sync_metadata', 'records', 'notes', 'study_progress', 'bookmarks', 'saved_questions', 'test_attempts',
      'user_preferences', 'record_versions', 'backup_snapshots', 'sync_conflicts', 'migration_batches', 'migration_records', 'audit_log'] loop
    perform t.be('asha');
    perform t.fails(format('delete from public.%I', tab), 'permission denied', 'deleting from ' || tab);
    perform t.fails(format('insert into public.%I default values', tab), 'permission denied', 'inserting into ' || tab);
    perform set_config('role', 'anon', true); perform set_config('request.jwt.claims', '{"role": "anon"}', true);
    perform t.fails(format('select count(*) from public.%I', tab), 'permission denied', 'a visitor reads ' || tab);
  end loop;
  perform t.is(public.platform_info() ->> 'registration', 'approval', 'a visitor may know how registration works');
  perform t.fails(format('select public.sync_pull(%L, 0)', t.dev('asha')), 'permission denied', 'a visitor calls a function');
  -- a device of someone else
  perform t.be('ravi'); perform t.fails(format('select public.sync_pull(%L, 0)', t.dev('asha')), 'device-unknown', 'the device of another account');
  select id into v_other from t.people where name = 'asha';
  perform t.fails(format('select public.owner_student(%L, %L)', t.dev('ravi'), v_other), 'not-owner', 'a student opens the record of another');
  perform t.fails(format('select public.owner_export(%L, %L)', t.dev('ravi'), v_other), 'not-owner', 'a student exports another');
  perform t.fails(format('select app.state_at(%L, 100)', v_other), 'permission denied', 'an internal function');
  select count(*) into n from public.profiles; perform t.is(n, 1::bigint, 'a student sees one profile');
  -- the owner sees figures and never the text of a note
  perform t.be('owner'); r := public.owner_student(t.dev('owner'), v_other);
  perform t.is((r #>> '{figures,questions}')::int, 10, 'questions answered'); perform t.is((r #>> '{figures,topics}')::int, 1, 'topics studied'); perform t.is((r #>> '{counts,notes}')::int, 1, 'number of notes');
  perform t.is(position('Private words' in r::text), 0, 'the overview contains no note');
  r := public.owner_export(t.dev('owner'), v_other); perform t.is(position('Private words' in r::text), 0, 'the export contains no note'); perform t.is((r ->> 'notes')::int, 1, 'and says how many there are');
  perform t.is(jsonb_array_length(r -> 'rows'), 2, 'the export has the other records');
  select count(*) into n from public.audit_log where action = 'records-exported' and subject = v_other; perform t.is(n, 1::bigint, 'the export is recorded');
  perform t.be('asha'); r := public.list_activity(t.dev('asha')); perform t.is(r -> 0 ->> 'action', 'records-exported', 'and the student can see that'); perform t.is((r -> 0 ->> 'by_owner')::boolean, true, 'as an act of the owner');
  raise notice 'ok  separation of accounts, closed tables, limits of the owner';
end $$;

do $$
declare f record;
begin
  for f in select p.oid::regprocedure::text as s, n.nspname, p.proname, p.prosecdef, p.proconfig from pg_proc p join pg_namespace n on n.oid = p.pronamespace where n.nspname in ('app', 'public') loop
    if has_function_privilege('anon', f.s, 'execute') and f.proname not in ('platform_info', 'device_revoked') then raise exception 'a visitor may run %', f.s; end if;
    if f.nspname = 'app' and has_function_privilege('authenticated', f.s, 'execute') and f.proname not in ('uid', 'session_id', 'is_owner') then raise exception 'an account may run %', f.s; end if;
    if f.prosecdef and not coalesce(f.proconfig::text like '%search_path=%', false) then raise exception '% has no fixed search path', f.s; end if;
  end loop;
  for f in select relname from pg_class where relnamespace = 'public'::regnamespace and relkind in ('r', 'p') and not relrowsecurity loop raise exception 'row level security is off for %', f.relname; end loop;
  raise notice 'ok  permissions of every function, row level security of every table';
end $$;

-- ---------------------------------------------------------------- synchronisation
do $$
declare r jsonb; r2 jsonb;
begin
  perform t.be('asha-phone'); perform public.open_session(t.dev('asha-phone'), 'Phone', 'Chrome on Android');
  r := public.sync_pull(t.dev('asha-phone'), 0); perform t.is(jsonb_array_length(r -> 'rows'), 3, 'the second device receives everything');
  perform t.is(r #>> '{rows,0,5}', 'Private words of Asha', 'with its content');
  -- both devices change the same note
  r := t.push('asha-phone', t.c('notes', 'note', 'h1-src', 1, '"Changed on the phone"')); perform t.is(r #>> '{0,1}', 'ok', 'the first change is stored'); perform t.is((r #>> '{0,2}')::int, 2, 'as version two');
  r := t.push('asha', t.c('notes', 'note', 'h1-src', 1, '"Changed on the laptop"')); perform t.is(r #>> '{0,1}', 'conflict', 'the second does not overwrite it'); perform t.is(r #>> '{0,4}', 'Changed on the phone', 'and receives the stored text');
  r := t.push('asha', t.c('notes', 'note', 'h1-src', 2, '"Changed on the laptop"', jsonb_build_object('d', 'Changed on the phone', 'v', t.dev('asha-phone'))));
  perform t.is(r #>> '{0,1}', 'ok', 'a second attempt from the right version'); perform t.is((r #>> '{0,2}')::int, 3, 'is version three');
  -- the same content twice, as after a lost answer
  r2 := t.push('asha', t.c('notes', 'note', 'h1-src', 2, '"Changed on the laptop"')); perform t.is(r2 #>> '{0,1}', 'ok', 'a repeated change is recognised'); perform t.is(r2 #>> '{0,3}', r #>> '{0,3}', 'and has no effect');
  -- a numbered parcel whose answer was lost, sent again after another device has already changed the same record
  perform t.be('asha'); r := public.sync_push(t.dev('asha'), jsonb_build_array(t.c('bookmarks', 'page', 'parcel', 0, '"first"')), '00000000-0000-4000-8000-0000000000aa');
  perform t.push('asha-phone', t.c('bookmarks', 'page', 'parcel', 1, '"second"')); perform t.be('asha');
  r2 := public.sync_push(t.dev('asha'), jsonb_build_array(t.c('bookmarks', 'page', 'parcel', 0, '"first"')), '00000000-0000-4000-8000-0000000000aa');
  perform t.is(r2 -> 'results', r -> 'results', 'the same parcel gets the same answer'); perform t.is(public.sync_pull(t.dev('asha'), (r ->> 'rev')::bigint) #>> '{rows,0,5}', 'second', 'and changes nothing');
  r := public.sync_push(t.dev('asha'), jsonb_build_array(t.c('bookmarks', 'page', 'parcel', 1, '"late"')), '00000000-0000-4000-8000-0000000000ab'); perform t.is(r #>> '{results,0,4}', 'second', 'a conflict names the stored content');
  r := public.sync_push(t.dev('asha'), jsonb_build_array(t.c('bookmarks', 'page', 'parcel', 1, '"late"')), '00000000-0000-4000-8000-0000000000ab'); perform t.is(jsonb_array_length(r #> '{results,0}'), 2, 'and is remembered without it');
  perform t.push('asha', t.c('bookmarks', 'page', 'parcel', 2, null));
  r := public.sync_pull(t.dev('asha'), 0); perform t.is((r ->> 'conflicts')::int, 1, 'one pair of versions is open');
  -- refused records do not stop the others
  r := t.push('asha', t.c('secrets', 'x', 'y', 0, '1'), t.c('notes', 'Bad Kind', 'y', 0, '1'), t.c('notes', 'dump', 'd1', 0, '{"t": "Idea"}'), t.c('notes', 'dump', 'none', 0, null));
  perform t.is(r #>> '{0,1}', 'refused', 'an unknown table'); perform t.is(r #>> '{1,1}', 'refused', 'a bad kind'); perform t.is(r #>> '{2,1}', 'ok', 'a good record after them'); perform t.is(r #>> '{3,1}', 'ok', 'deleting what does not exist');
  -- deletion reaches the other device
  r := public.sync_pull(t.dev('asha'), 0); perform t.push('asha', t.c('notes', 'dump', 'd1', 1, null));
  perform t.be('asha-phone'); r2 := public.sync_pull(t.dev('asha-phone'), (r ->> 'rev')::bigint); perform t.is(jsonb_array_length(r2 -> 'rows'), 1, 'one change since'); perform t.is(r2 #> '{rows,0,5}', 'null'::jsonb, 'which is the deletion');
  -- pages
  r := public.sync_pull(t.dev('asha-phone'), 0, 1); perform t.is((r ->> 'more')::boolean, true, 'there is more'); perform t.is(jsonb_array_length(r -> 'rows'), 1, 'one row a page');
  r2 := public.sync_pull(t.dev('asha-phone'), (r ->> 'rev')::bigint, 1); if (r2 #>> '{rows,0,4}')::bigint <= (r ->> 'rev')::bigint then raise exception 'a page repeats a row'; end if;
  perform t.fails(format('select public.sync_push(%L, %L)', t.dev('asha-phone'), '{"a": 1}'), 'bad-request', 'something other than a list');
  raise notice 'ok  versions, conflicts, repeated and refused changes, deletions, pages';
end $$;

-- ---------------------------------------------------------------- two versions, history
do $$
declare r jsonb; v_id uuid; v_rev bigint;
begin
  perform t.be('asha'); r := public.list_conflicts(t.dev('asha')); perform t.is(jsonb_array_length(r), 1, 'the open pair');
  perform t.is(r #>> '{0,other}', 'Changed on the phone', 'the version kept aside'); perform t.is(r #>> '{0,now}', 'Changed on the laptop', 'the version in use'); perform t.is(r #>> '{0,other_device}', 'Phone', 'and its device');
  v_id := (r #>> '{0,id}')::uuid;
  perform t.be('ravi'); perform t.fails(format('select public.resolve_conflict(%L, %L, ''other'')', t.dev('ravi'), v_id), 'conflict-unknown', 'settling the versions of another account');
  perform t.be('asha'); perform public.resolve_conflict(t.dev('asha'), v_id, 'both', '"Changed on the laptop\n\nChanged on the phone"');
  perform t.is((select data #>> '{}' from public.notes where key = 'h1-src'), E'Changed on the laptop\n\nChanged on the phone', 'both texts joined'); perform t.is(jsonb_array_length(public.list_conflicts(t.dev('asha'))), 0, 'nothing is open');
  r := public.record_history(t.dev('asha'), 'notes', 'note', 'h1-src'); perform t.is(jsonb_array_length(r), 4, 'every version of the note is there'); perform t.is(r #>> '{3,data}', 'Private words of Asha', 'down to the first');
  v_rev := (r #>> '{3,rev}')::bigint; perform public.restore_record(t.dev('asha'), 'notes', 'note', 'h1-src', v_rev);
  perform t.is((select data #>> '{}' from public.notes where key = 'h1-src'), 'Private words of Asha', 'the first version again');
  r := public.list_versions(t.dev('asha')); perform t.is((select count(*) from jsonb_array_elements(r) e where (e ->> 'deleted')::boolean), 1::bigint, 'a deleted entry is listed');
  perform t.fails(format('select public.restore_record(%L, ''notes'', ''note'', ''h1-src'', 999999)', t.dev('asha')), 'version-unknown', 'a version that does not exist');
  raise notice 'ok  settling two versions, history of a note';
end $$;

-- ---------------------------------------------------------------- backups
do $$
declare v_a uuid; v_b uuid; r jsonb; before jsonb; n integer;
begin
  perform t.push('asha', t.c('saved_questions', 'mark', 'q1', 0, '{"fav": 1}'), t.c('saved_questions', 'mark', 'q2', 0, '{"fav": 1}'), t.c('bookmarks', 'page', 'h1-src', 0, '{"a": 1}'), t.c('test_attempts', 'mock', 'm1', 0, '{"score": 61}'));
  v_a := public.create_snapshot(t.dev('asha'), 'Before the revision');
  select jsonb_object_agg(collection || kind || key, data) into before from public.records where data is not null and user_id = app.uid();
  perform t.push('asha', t.c('saved_questions', 'mark', 'q1', 1, null), t.c('saved_questions', 'mark', 'q2', 1, '{"fav": 2}'), t.c('saved_questions', 'mark', 'q3', 0, '{"fav": 3}'), t.c('bookmarks', 'page', 'h1-src', 1, null));
  v_b := public.create_snapshot(t.dev('asha'), 'After it');
  perform t.push('asha', t.c('saved_questions', 'mark', 'q2', 2, '{"fav": 9}'), t.c('saved_questions', 'mark', 'q3', 1, null));
  -- reading a snapshot after later changes
  r := public.snapshot_records(t.dev('asha'), v_a); perform t.is((select jsonb_object_agg((e ->> 0) || (e ->> 1) || (e ->> 2), e -> 3) from jsonb_array_elements(r -> 'rows') e), before, 'the first backup reads exactly as it was');
  r := public.snapshot_records(t.dev('asha'), v_b); perform t.is((select e #>> '{3,fav}' from jsonb_array_elements(r -> 'rows') e where e ->> 2 = 'q2'), '2', 'the second has its own state');
  r := public.compare_snapshot(t.dev('asha'), v_a); perform t.is(r -> 'saved_questions', '{"same": 0, "lost": 1, "newer": 0, "changed": 1}'::jsonb, 'what a restore would change'); perform t.is((r #>> '{bookmarks,lost}')::int, 1, 'and in the bookmarks');
  -- only what was lost, in one area
  r := public.restore_snapshot(t.dev('asha'), v_a, array['saved_questions'], 'missing'); perform t.is((r ->> 'changed')::int, 1, 'one record comes back');
  perform t.is((select data from public.saved_questions where key = 'q1'), '{"fav": 1}'::jsonb, 'the deleted one'); perform t.is((select data from public.saved_questions where key = 'q2'), '{"fav": 9}'::jsonb, 'a later change stays');
  perform t.is((select data from public.bookmarks where key = 'h1-src'), null::jsonb, 'another area is not touched');
  -- everything exactly
  perform t.push('asha', t.c('notes', 'note', 'later', 0, '"Written later"'));
  r := public.restore_snapshot(t.dev('asha'), v_a, null, 'exact');
  perform t.is((select jsonb_object_agg(collection || kind || key, data) from public.records where data is not null and user_id = app.uid()), before, 'the workspace is exactly as it was');
  -- and back again, because a backup was made before the restore
  perform public.restore_snapshot(t.dev('asha'), (r ->> 'before')::uuid, null, 'exact'); perform t.is((select data #>> '{}' from public.notes where key = 'later'), 'Written later', 'a restore can itself be undone');
  perform t.is((public.compare_snapshot(t.dev('asha'), (r ->> 'before')::uuid) #>> '{notes,changed}')::int, 0, 'nothing differs');
  -- the other device learns of all this
  perform t.be('asha-phone'); r := public.sync_pull(t.dev('asha-phone'), 0); select count(*) into n from public.records where data is not null and user_id = app.uid(); perform t.is(jsonb_array_length(r -> 'rows'), n, 'a full download has every record');
  perform t.be('ravi'); perform t.fails(format('select public.restore_snapshot(%L, %L)', t.dev('ravi'), v_a), 'snapshot-unknown', 'restoring the backup of another account'); perform t.fails(format('select public.snapshot_records(%L, %L)', t.dev('ravi'), v_a), 'snapshot-unknown', 'reading it');
  -- the owner restores for a student and this is recorded
  perform t.be('owner'); perform public.owner_restore(t.dev('owner'), (select id from t.people where name = 'asha'), v_b, array['saved_questions'], 'exact');
  perform t.be('asha'); perform t.is((select data from public.saved_questions where key = 'q2'), '{"fav": 2}'::jsonb, 'restored by the owner'); perform t.is(public.list_activity(t.dev('asha')) #>> '{0,by_owner}', 'true', 'and shown as such');
  raise notice 'ok  backups: reading, comparing, selective and full restore, undoing a restore, restore by the owner';
end $$;

do $$
declare n bigint; v uuid := (select id from t.people where name = 'ravi');
begin
  reset role;
  select count(*) into n from public.backup_snapshots where user_id = v and kind = 'daily'; perform t.is(n, 0::bigint, 'nothing to back up on the first day');
  update public.records set updated_at = now() - interval '1 day' where user_id = v;
  perform t.push('ravi', t.c('notes', 'note', 'h1-src', 1, '"Second day"')); reset role;
  select count(*) into n from public.backup_snapshots where user_id = v and kind = 'daily'; perform t.is(n, 1::bigint, 'a backup before the first change of the day');
  perform t.push('ravi', t.c('notes', 'note', 'h1-src', 2, '"Second day, later"')); reset role;
  select count(*) into n from public.backup_snapshots where user_id = v and kind = 'daily'; perform t.is(n, 1::bigint, 'and only one a day');
  perform t.is((select data #>> '{}' from app.state_at(v, (select rev from public.backup_snapshots where user_id = v and kind = 'daily'))), 'Private words of Ravi', 'it holds the state before the change');
  raise notice 'ok  the backup of the day';
end $$;

-- ---------------------------------------------------------------- moving browser data
do $$
declare r jsonb; v_batch uuid; before jsonb;
begin
  perform t.be('ravi'); select jsonb_object_agg(collection || kind || key, data) into before from public.records where data is not null and user_id = app.uid();
  r := public.begin_move(t.dev('ravi')); v_batch := (r ->> 'batch')::uuid;
  perform t.is(public.put_move(t.dev('ravi'), v_batch, '[["notes","note","a","One"],["notes","note","b","Two"],["study_progress","topic","h1",{"st":2}],["nonsense","x","y",1]]'), 3, 'three records are set aside');
  perform t.push('ravi', t.c('notes', 'note', 'a', 0, '"One"'), t.c('notes', 'note', 'b', 0, '"Two and more"'));
  r := public.finish_move(t.dev('ravi'), v_batch, '{"test": true}'); perform t.is(r ->> 'state', 'merged', 'a missing record keeps the move open'); perform t.is(r -> 'missing', '[["study_progress","topic","h1"]]'::jsonb, 'and is named');
  perform t.push('ravi', t.c('study_progress', 'topic', 'h1', 0, '{"st": 2}'));
  r := public.finish_move(t.dev('ravi'), v_batch, '{"test": false}'); perform t.is(r ->> 'state', 'merged', 'without a restore test the move is not complete');
  r := public.finish_move(t.dev('ravi'), v_batch, '{"test": true}'); perform t.is(r ->> 'state', 'verified', 'with all records and a test it is'); perform t.is(r #> '{counts,notes}', '{"read": 2, "present": 2, "identical": 1}'::jsonb, 'with the numbers');
  perform public.undo_move(t.dev('ravi'), v_batch); perform t.is((select jsonb_object_agg(collection || kind || key, data) from public.records where data is not null and user_id = app.uid()), before, 'undoing a move returns the workspace');
  perform t.be('asha'); perform t.fails(format('select public.put_move(%L, %L, ''[]'')', t.dev('asha'), v_batch), 'move-unknown', 'the move of another account');
  raise notice 'ok  moving browser data: set aside, compared, verified, undone';
end $$;

-- ---------------------------------------------------------------- devices, pausing, leaving, nightly work
do $$
declare r jsonb; n bigint; v uuid := (select id from t.people where name = 'asha'); v_ravi uuid := (select id from t.people where name = 'ravi');
begin
  perform t.be('asha'); perform t.is(jsonb_array_length(public.list_devices(t.dev('asha'))), 2, 'two devices');
  perform t.fails(format('select public.revoke_device(%L, %L)', t.dev('asha'), t.dev('asha')), 'same-device', 'the present device is signed out differently');
  perform t.is(public.revoke_device(t.dev('asha'), t.dev('asha-phone')), true, 'the phone is signed out');
  perform t.be('asha-phone'); perform t.fails(format('select public.sync_pull(%L, 0)', t.dev('asha-phone')), 'signed-out', 'its token is refused at once'); select count(*) into n from public.notes; perform t.is(n, 0::bigint, 'and reads nothing from the tables');
  perform t.is(public.device_revoked(v, t.dev('asha-phone')), true, 'the phone can learn why'); perform t.is(public.device_revoked(v, t.dev('asha')), false, 'the other device is not concerned'); perform t.is(public.device_revoked(v_ravi, t.dev('asha-phone')), false, 'nor another account');
  reset role; select count(*) into n from auth.sessions where user_id = v; perform t.is(n, 1::bigint, 'its session is gone from the authentication service');
  update t.people set session = gen_random_uuid() where name = 'asha-phone';
  perform t.be('asha-phone'); perform t.is(public.open_session(t.dev('asha-phone'), 'Phone') ->> 'status', 'active', 'a new sign-in opens it again');
  perform t.be('owner'); perform public.owner_set_status(t.dev('owner'), v_ravi, 'paused');
  perform t.be('ravi'); perform t.fails(format('select public.sync_pull(%L, 0)', t.dev('ravi')), 'account-paused', 'a paused account reads nothing'); perform t.is(public.open_session(t.dev('ravi'), '') ->> 'status', 'paused', 'and is told so');
  perform t.be('owner'); perform public.owner_set_status(t.dev('owner'), v_ravi, 'active'); perform t.fails(format('select public.request_deletion(%L)', t.dev('owner')), 'owner-stays', 'the owner cannot leave by mistake');
  perform t.fails(format('select public.owner_set_status(%L, %L, ''paused'')', t.dev('owner'), app.uid()), 'student-unknown', 'an owner is not managed as a student');
  perform t.be('ravi'); r := public.request_deletion(t.dev('ravi')); perform t.is(r ->> 'status', 'leaving', 'a student can leave'); perform t.fails(format('select public.sync_push(%L, ''[]'')', t.dev('ravi')), 'account-leaving', 'nothing new is stored');
  perform t.is(jsonb_array_length(public.sync_pull(t.dev('ravi'), 0) -> 'rows') > 0, true, 'but everything can still be downloaded');
  perform t.is((r ->> 'leave_own')::boolean, true, 'it was a request of their own'); perform t.is(public.cancel_deletion(t.dev('ravi')) ->> 'status', 'active', 'and the decision can be withdrawn');
  perform t.be('owner'); perform public.owner_set_status(t.dev('owner'), v_ravi, 'leaving'); perform t.be('ravi'); perform t.is((public.open_session(t.dev('ravi'), '') ->> 'leave_own')::boolean, false, 'the owner has closed the account');
  perform t.fails(format('select public.cancel_deletion(%L)', t.dev('ravi')), 'account-leaving', 'a closed account cannot open itself again'); perform t.be('owner'); perform t.fails(format('select public.owner_set_status(%L, %L, ''paused'')', t.dev('owner'), v_ravi), 'account-leaving', 'pausing does not set a deletion aside');
  perform public.owner_set_status(t.dev('owner'), v_ravi, 'active'); perform t.be('ravi'); perform public.request_deletion(t.dev('ravi'));
  reset role; perform app.nightly(); select count(*) into n from auth.users where id = v_ravi; perform t.is(n, 1::bigint, 'before the day nothing is deleted');
  update public.profiles set leave_at = now() - interval '1 minute' where user_id = v_ravi; perform app.nightly();
  select count(*) into n from auth.users where id = v_ravi; perform t.is(n, 0::bigint, 'on the day the account is deleted'); select count(*) into n from public.records where user_id = v_ravi; perform t.is(n, 0::bigint, 'with all its records');
  select count(*) into n from public.audit_log where subject = v_ravi and action = 'account-deleted'; perform t.is(n, 1::bigint, 'and the deletion is recorded');
  raise notice 'ok  devices, pausing, leaving and the final deletion';
end $$;

do $$
declare n bigint; v uuid := (select id from t.people where name = 'owner'); a uuid; kept jsonb;
begin
  perform t.push('owner', t.c('study_progress', 'topic', 'x', 0, '{"st": 1}')); a := public.create_snapshot(t.dev('owner'), 'Kept');
  perform t.push('owner', t.c('study_progress', 'topic', 'x', 1, '{"st": 2}')); perform public.create_snapshot(t.dev('owner'), 'Second'); perform t.push('owner', t.c('study_progress', 'topic', 'x', 2, '{"st": 3}'));
  reset role; select count(*) into n from public.record_versions where user_id = v and key = 'x'; perform t.is(n, 2::bigint, 'two versions are set aside for two backups');
  delete from public.backup_snapshots where user_id = v and label = 'Second'; perform app.nightly();
  select count(*) into n from public.record_versions where user_id = v and key = 'x'; perform t.is(n, 1::bigint, 'the nightly work removes what no backup needs');
  perform t.be('owner'); select (public.snapshot_records(t.dev('owner'), a) -> 'rows') into kept; perform t.is((select e #>> '{3,st}' from jsonb_array_elements(kept) e where e ->> 2 = 'x'), '1', 'the remaining backup is complete');
  reset role;
  insert into public.backup_snapshots (user_id, rev, kind, created_at) select v, 1, 'daily', now() - make_interval(days => d) from generate_series(1, 120) d; perform app.nightly();
  select count(*) into n from public.backup_snapshots where user_id = v and kind = 'daily' and created_at > now() - interval '30 days'; perform t.is(n >= 29, true, 'thirty days are kept one by one');
  select count(*) into n from public.backup_snapshots where user_id = v and kind = 'daily' and created_at < now() - interval '31 days'; perform t.is(n between 12 and 14, true, 'then one a week, found ' || n);
  raise notice 'ok  tidying of backups and versions';
end $$;

-- ---------------------------------------------------------------- registration modes, settings
do $$
declare r jsonb;
begin
  perform t.be('asha'); perform t.fails(format('select public.owner_save_settings(%L, ''{"registration": "open"}'')', t.dev('asha')), 'not-owner', 'a student changes the settings');
  perform t.be('owner'); r := public.owner_save_settings(t.dev('owner'), '{"registration": "open", "keep_daily": 45, "time_zone": "Mars/Crater"}'); perform t.is(r ->> 'registration', 'open', 'the owner does'); perform t.is(r ->> 'keep_daily', '45', 'for the backups too'); perform t.is(r ->> 'time_zone', 'Asia/Kolkata', 'an unknown time zone is ignored');
  reset role; update auth.users set email_confirmed_at = now() where email = 'guest@example.org';
  perform t.be('guest'); perform t.is(public.open_session(t.dev('guest'), '') ->> 'status', 'active', 'with open registration nobody waits'); perform t.is(public.open_session(t.dev('guest'), '') ->> 'role', 'student', 'but everyone is a student');
  perform t.fails('select app.remove_owner(''owner@example.org'')', 'permission denied', 'a student removes the owner');
  reset role; perform t.fails('select app.remove_owner(''owner@example.org'')', 'only owner', 'the last owner stays');
  raise notice 'ok  registration modes and settings';
end $$;
-- ---------------------------------------------------------------- weekly files of the owner
do $$
declare n bigint; v uuid := (select id from t.people where name = 'owner'); w uuid := (select id from t.people where name = 'asha');
begin
  if to_regclass('storage.objects') is null then raise notice 'skipped  the file storage is not present here'; return; end if;
  perform t.be('owner'); insert into storage.objects (bucket_id, name) values ('backups', v || '/2026-12-01.json'); select count(*) into n from storage.objects; perform t.is(n, 1::bigint, 'the owner stores a file and finds it');
  perform t.fails(format('insert into storage.objects (bucket_id, name) values (''backups'', %L)', w || '/2026-12-01.json'), 'row-level security', 'in the own folder only');
  perform t.be('asha'); select count(*) into n from storage.objects; perform t.is(n, 0::bigint, 'a student sees no file');
  perform t.fails(format('insert into storage.objects (bucket_id, name) values (''backups'', %L)', w || '/2026-12-01.json'), 'row-level security', 'and stores none');
  delete from storage.objects; perform t.be('owner'); select count(*) into n from storage.objects; perform t.is(n, 1::bigint, 'nor removes one'); delete from storage.objects; select count(*) into n from storage.objects; perform t.is(n, 0::bigint, 'the owner does');
  reset role; raise notice 'ok  weekly files of the owner';
end $$;
rollback;
\echo All rules hold.
