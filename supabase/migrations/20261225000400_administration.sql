-- ctrl + JRF, central database. Part 4 of 4: student management, the nightly work, storage and the final permissions.
--
-- Every function named owner_ begins with app.enter_owner. The owner sees figures about a student's progress and the
-- results of tests. The text of a student's notes is not handed out by any of these functions; the owner can restore
-- it for the student without reading it.

-- Progress in figures, computed from the topics, the daily log and the submitted papers
create function app.figures(p_uid uuid) returns jsonb language sql stable security definer set search_path = '' as $$
  with days as (
    select r.key::date as day, coalesce((r.data ->> 'q')::numeric, 0) as q, coalesce((r.data ->> 'c')::numeric, 0) as c,
      greatest(coalesce((r.data ->> 'min')::numeric, 0), coalesce((select sum(value::numeric) from jsonb_each_text(coalesce(r.data -> 'act', '{}'))), 0)) as minutes
    from public.study_progress r where r.user_id = p_uid and r.kind = 'day' and r.data is not null and r.key ~ '^\d{4}-\d{2}-\d{2}$'
  ), topics as (
    select coalesce((r.data ->> 'st')::integer, 0) as st from public.study_progress r where r.user_id = p_uid and r.kind = 'topic' and r.data is not null
  )
  select jsonb_build_object(
    'topics', (select count(*) from topics where st >= 2), 'secure', (select count(*) from topics where st >= 3),
    'questions', coalesce((select sum(q) from days), 0), 'correct', coalesce((select sum(c) from days), 0),
    'days', (select count(*) from days where q > 0 or minutes > 0),
    'week_minutes', coalesce((select round(sum(minutes)) from days where day > current_date - 7), 0),
    'week_questions', coalesce((select sum(q) from days where day > current_date - 7), 0),
    'last_day', (select max(day) from days where q > 0 or minutes > 0),
    'papers', (select count(*) from public.test_attempts r where r.user_id = p_uid and r.kind = 'mock' and r.data is not null))
$$;

create function public.owner_overview(p_device uuid) returns jsonb language plpgsql stable security definer set search_path = '' as $$
declare v_uid uuid := app.enter_owner(p_device);
begin
  return jsonb_build_object(
    'accounts', (select coalesce(jsonb_object_agg(status, n), '{}') from (select status, count(*) as n from public.profiles p where app.role_of(p.user_id) <> 'owner' group by status) x),
    'invitations', (select count(*) from public.invitations where used_at is null and revoked_at is null and expires_at > now()),
    'settings', (select to_jsonb(s) - 'id' - 'updated_by' from public.platform_settings s),
    'moves', (select count(*) from public.migration_batches where user_id = v_uid));
end $$;

create function public.owner_students(p_device uuid) returns jsonb language plpgsql stable security definer set search_path = '' as $$
declare v_uid uuid := app.enter_owner(p_device);
begin
  return coalesce((select jsonb_agg(jsonb_build_object('user', p.user_id, 'name', p.display_name, 'email', p.email, 'status', p.status, 'since', p.created_at, 'seen_at', p.last_seen_at,
      'leave_at', p.leave_at, 'student_no', e.student_no, 'cohort', e.cohort, 'sync_at', (select max(last_sync_at) from public.devices d where d.user_id = p.user_id),
      'figures', case when p.status <> 'pending' then app.figures(p.user_id) end) order by (p.status = 'pending') desc, p.display_name, p.email)
    from public.profiles p left join public.student_enrollments e on e.user_id = p.user_id where app.role_of(p.user_id) <> 'owner'), '[]');
end $$;

create function app.student(p_user uuid) returns void language plpgsql stable security definer set search_path = '' as $$
begin
  if not exists (select 1 from public.profiles where user_id = p_user) then perform app.fail('student-unknown'); end if;
  if app.role_of(p_user) = 'owner' then perform app.fail('student-unknown'); end if;
end $$;

create function public.owner_student(p_device uuid, p_user uuid) returns jsonb language plpgsql stable security definer set search_path = '' as $$
declare v_uid uuid := app.enter_owner(p_device);
begin
  perform app.student(p_user);
  return (select jsonb_build_object('user', p.user_id, 'name', p.display_name, 'email', p.email, 'status', p.status, 'since', p.created_at, 'seen_at', p.last_seen_at, 'leave_at', p.leave_at,
      'student_no', e.student_no, 'cohort', e.cohort, 'note', e.note, 'enrolled_at', e.enrolled_at, 'ended_at', e.ended_at,
      'figures', app.figures(p.user_id),
      'topics', coalesce((select jsonb_object_agg(r.key, r.data -> 'st') from public.study_progress r where r.user_id = p.user_id and r.kind = 'topic' and r.data is not null), '{}'),
      'days', coalesce((select jsonb_agg(jsonb_build_array(x.key, coalesce(x.data -> 'q', '0'), coalesce(x.data -> 'c', '0')) order by x.key desc)
        from (select r.key, r.data from public.study_progress r where r.user_id = p.user_id and r.kind = 'day' and r.data is not null order by r.key desc limit 30) x), '[]'),
      'papers', coalesce((select jsonb_agg(jsonb_build_object('day', x.data -> 'day', 'title', x.data -> 't', 'kind', x.data -> 'kind', 'score', x.data -> 'score', 'total', x.data -> 'total',
          'marks', x.data -> 'marks', 'max', x.data -> 'max', 'minutes', x.data -> 'min') order by x.data ->> 'day' desc)
        from (select r.data from public.test_attempts r where r.user_id = p.user_id and r.kind = 'mock' and r.data is not null order by r.data ->> 'day' desc limit 30) x), '[]'),
      'counts', coalesce((select jsonb_object_agg(collection, n) from (select r.collection, count(*) as n from public.records r where r.user_id = p.user_id and r.data is not null group by r.collection) c), '{}'),
      'devices', coalesce((select jsonb_agg(jsonb_build_object('name', d.name, 'platform', d.platform, 'sync_at', d.last_sync_at, 'closed', d.revoked_at is not null or d.signed_out_at is not null) order by d.last_seen_at desc)
        from public.devices d where d.user_id = p.user_id), '[]'),
      'backups', coalesce((select jsonb_agg(jsonb_build_object('id', s.id, 'kind', s.kind, 'label', s.label, 'at', s.created_at, 'counts', s.counts) order by s.created_at desc)
        from (select * from public.backup_snapshots where user_id = p.user_id order by created_at desc limit 40) s), '[]'),
      'activity', coalesce((select jsonb_agg(jsonb_build_object('at', a.at, 'action', a.action, 'detail', a.detail, 'by_owner', a.actor is not null and a.actor <> p.user_id) order by a.id desc)
        from (select * from public.audit_log where subject = p.user_id order by id desc limit 40) a), '[]'))
    from public.profiles p left join public.student_enrollments e on e.user_id = p.user_id where p.user_id = p_user);
end $$;

create function public.owner_invite(p_device uuid, p_email text default '', p_name text default '', p_cohort text default '', p_days integer default 14) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare v_uid uuid := app.enter_owner(p_device); v_bytes bytea := uuid_send(gen_random_uuid()) || uuid_send(gen_random_uuid()); v_code text := ''; v_id uuid; i integer; v_email text := lower(trim(coalesce(p_email, '')));
begin
  if v_email <> '' and v_email !~ '^[^@\s]+@[^@\s]+\.[^@\s]+$' then perform app.fail('email-invalid'); end if;
  if v_email <> '' and exists (select 1 from public.profiles where lower(email) = v_email and status <> 'pending') then perform app.fail('already-registered'); end if;
  foreach i in array array[0, 1, 2, 3, 4, 5, 9, 10, 11, 12, 13, 14] loop      -- bytes 6 to 8 of a uuid are not random throughout
    v_code := v_code || substr('ABCDEFGHJKMNPQRSTUVWXYZ23456789', 1 + (get_byte(v_bytes, i) * 256 + get_byte(v_bytes, 16 + i)) % 31, 1);
  end loop;
  insert into public.invitations (code_hash, email, display_name, cohort, created_by, expires_at)
    values (app.code_hash(v_code), v_email, left(trim(coalesce(p_name, '')), 80), left(trim(coalesce(p_cohort, '')), 80), v_uid, now() + make_interval(days => least(greatest(coalesce(p_days, 14), 1), 180))) returning id into v_id;
  perform app.log(v_uid, null, 'invitation-made', jsonb_build_object('invitation', v_id, 'email', v_email, 'cohort', p_cohort));
  return jsonb_build_object('id', v_id, 'code', substr(v_code, 1, 4) || '-' || substr(v_code, 5, 4) || '-' || substr(v_code, 9, 4));
end $$;

create function public.owner_invitations(p_device uuid) returns jsonb language plpgsql stable security definer set search_path = '' as $$
declare v_uid uuid := app.enter_owner(p_device);
begin
  return coalesce((select jsonb_agg(jsonb_build_object('id', i.id, 'email', i.email, 'name', i.display_name, 'cohort', i.cohort, 'at', i.created_at, 'until', i.expires_at,
      'used_at', i.used_at, 'used_by', p.email, 'state', case when i.used_at is not null then 'used' when i.revoked_at is not null then 'withdrawn' when i.expires_at < now() then 'expired' else 'open' end) order by i.created_at desc)
    from public.invitations i left join public.profiles p on p.user_id = i.used_by), '[]');
end $$;

create function public.owner_withdraw_invitation(p_device uuid, p_id uuid) returns void language plpgsql security definer set search_path = '' as $$
declare v_uid uuid := app.enter_owner(p_device);
begin
  update public.invitations set revoked_at = now() where id = p_id and used_at is null and revoked_at is null;
  if found then perform app.log(v_uid, null, 'invitation-withdrawn', jsonb_build_object('invitation', p_id)); end if;
end $$;

-- p_state: 'active' admits or readmits, 'paused' closes the account without deleting anything, 'leaving' starts the deletion period
create function public.owner_set_status(p_device uuid, p_user uuid, p_state text) returns void language plpgsql security definer set search_path = '' as $$
declare v_uid uuid := app.enter_owner(p_device); v_days integer;
begin
  perform app.student(p_user);
  if p_state = 'active' then perform app.admit(p_user, v_uid);
  elsif p_state = 'paused' then
    update public.profiles set status = 'paused', updated_at = now() where user_id = p_user and status <> 'leaving';      -- a request to delete an account is not set aside by pausing it
    if not found then perform app.fail('account-leaving'); end if;
  elsif p_state = 'leaving' then
    select leave_days into v_days from public.platform_settings;
    update public.profiles set status = 'leaving', leave_at = now() + make_interval(days => v_days), leave_by = v_uid, updated_at = now() where user_id = p_user and status <> 'leaving';
    update public.student_enrollments set ended_at = now() where user_id = p_user;
  else perform app.fail('bad-request');
  end if;
  perform app.log(v_uid, p_user, 'account-' || p_state);
end $$;

create function public.owner_save_enrollment(p_device uuid, p_user uuid, p_name text, p_cohort text, p_note text) returns void language plpgsql security definer set search_path = '' as $$
declare v_uid uuid := app.enter_owner(p_device);
begin
  perform app.student(p_user);
  update public.profiles set display_name = left(trim(coalesce(p_name, display_name)), 80), updated_at = now() where user_id = p_user;
  insert into public.student_enrollments as e (user_id, cohort, note, enrolled_by) values (p_user, left(trim(coalesce(p_cohort, '')), 80), left(coalesce(p_note, ''), 2000), v_uid)
    on conflict (user_id) do update set cohort = excluded.cohort, note = excluded.note;
  perform app.log(v_uid, p_user, 'enrolment-changed', jsonb_build_object('cohort', p_cohort));
end $$;

create function public.owner_snapshot(p_device uuid, p_user uuid, p_label text default '') returns uuid language plpgsql security definer set search_path = '' as $$
declare v_uid uuid := app.enter_owner(p_device); v_id uuid;
begin
  perform app.student(p_user);
  v_id := app.snapshot(p_user, null, 'manual', p_label);
  perform app.log(v_uid, p_user, 'backup-made', jsonb_build_object('label', p_label));
  return v_id;
end $$;

create function public.owner_compare(p_device uuid, p_user uuid, p_snapshot uuid) returns jsonb language plpgsql stable security definer set search_path = '' as $$
declare v_uid uuid := app.enter_owner(p_device);
begin
  perform app.student(p_user);
  return app.compare(p_user, p_snapshot);
end $$;

create function public.owner_restore(p_device uuid, p_user uuid, p_snapshot uuid, p_collections text[] default null, p_mode text default 'exact') returns jsonb
language plpgsql security definer set search_path = '' as $$
declare v_uid uuid := app.enter_owner(p_device);
begin
  perform app.student(p_user);
  return app.restore(p_user, null, p_snapshot, p_collections, p_mode);
end $$;

-- A student's records in pages. Notes are counted but not handed out.
create function public.owner_export(p_device uuid, p_user uuid, p_offset integer default 0, p_limit integer default 1000) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare v_uid uuid := app.enter_owner(p_device); v_rows jsonb; v_n integer; v_limit integer := least(greatest(p_limit, 1), 2000);
begin
  perform app.student(p_user);
  if coalesce(p_offset, 0) = 0 then perform app.log(v_uid, p_user, 'records-exported', '{"without": "notes"}'); end if;
  select jsonb_agg(jsonb_build_array(collection, kind, key, data)), count(*) into v_rows, v_n
    from (select r.collection, r.kind, r.key, r.data from public.records r where r.user_id = p_user and r.data is not null and r.collection <> 'notes'
          order by r.collection, r.kind, r.key offset greatest(p_offset, 0) limit v_limit) x;
  return jsonb_build_object('rows', coalesce(v_rows, '[]'), 'more', v_n = v_limit,
    'notes', (select count(*) from public.notes n where n.user_id = p_user and n.data is not null));
end $$;

create function public.owner_save_settings(p_device uuid, p_settings jsonb) returns jsonb language plpgsql security definer set search_path = '' as $$
declare v_uid uuid := app.enter_owner(p_device); s public.platform_settings;
begin
  update public.platform_settings p set
    registration = coalesce(p_settings ->> 'registration', p.registration),
    time_zone = coalesce((select name from pg_catalog.pg_timezone_names where name = p_settings ->> 'time_zone'), p.time_zone),
    keep_daily = coalesce((p_settings ->> 'keep_daily')::integer, p.keep_daily), keep_weekly = coalesce((p_settings ->> 'keep_weekly')::integer, p.keep_weekly),
    keep_history = coalesce((p_settings ->> 'keep_history')::integer, p.keep_history), leave_days = coalesce((p_settings ->> 'leave_days')::integer, p.leave_days),
    updated_at = now(), updated_by = v_uid
  returning * into s;
  perform app.log(v_uid, null, 'platform-settings-changed', p_settings);
  return to_jsonb(s) - 'id' - 'updated_by';
end $$;

create function public.owner_activity(p_device uuid, p_before bigint default null, p_limit integer default 50) returns jsonb
language plpgsql stable security definer set search_path = '' as $$
declare v_uid uuid := app.enter_owner(p_device);
begin
  return coalesce((select jsonb_agg(jsonb_build_object('id', a.id, 'at', a.at, 'action', a.action, 'detail', a.detail, 'actor', coalesce(nullif(x.display_name, ''), x.email), 'subject', coalesce(nullif(y.display_name, ''), y.email),
      'mine', a.subject = v_uid) order by a.id desc)
    from (select * from public.audit_log where p_before is null or id < p_before order by id desc limit least(greatest(p_limit, 1), 200)) a
    left join public.profiles x on x.user_id = a.actor left join public.profiles y on y.user_id = a.subject), '[]');
end $$;

-- ---------------------------------------------------------------- nightly work
create function app.nightly() returns jsonb language plpgsql security definer set search_path = '' as $$
declare v_id uuid; v_made integer := 0; v_gone integer := 0; v_snapshots integer; v_versions integer; s public.platform_settings;
begin
  select * into s from public.platform_settings;
  for v_id in select m.user_id from public.sync_metadata m join public.profiles p using (user_id) where p.status in ('active', 'leaving') and m.rev > m.snapshot_rev loop
    if app.snapshot_of_the_day(v_id) is not null then v_made := v_made + 1; end if;
  end loop;
  -- daily snapshots for keep_daily days, then the first of each week for keep_weekly weeks; those before a change for 90 days
  delete from public.backup_snapshots b where
    (b.kind = 'daily' and b.created_at < now() - make_interval(days => s.keep_daily) and (b.created_at < now() - make_interval(days => s.keep_daily, weeks => s.keep_weekly)
      or exists (select 1 from public.backup_snapshots e where e.user_id = b.user_id and e.kind = 'daily' and e.created_at < b.created_at and date_trunc('week', e.created_at) = date_trunc('week', b.created_at))))
    or (b.kind in ('before-restore', 'before-import') and b.created_at < now() - interval '90 days');
  get diagnostics v_snapshots = row_count;
  delete from public.record_versions v where
    not exists (select 1 from public.backup_snapshots b where b.user_id = v.user_id and b.rev >= v.rev and b.rev < v.until_rev)
    and not (v.collection in ('notes', 'saved_questions') and v.data is not null and v.saved_at > now() - make_interval(days => s.keep_history));
  get diagnostics v_versions = row_count;
  delete from public.migration_records r using public.migration_batches b where b.id = r.batch_id and b.state in ('verified', 'undone') and b.finished_at < now() - interval '90 days';
  delete from app.closed_sessions where closed_at < now() - interval '8 days';
  delete from app.pushes where at < now() - interval '30 days';
  delete from public.sync_conflicts where resolved_at < now() - interval '180 days';
  delete from public.audit_log where at < now() - interval '3 years';
  for v_id in select user_id from public.profiles where status = 'leaving' and leave_at < now() and app.role_of(user_id) <> 'owner' loop
    begin                                                 -- one account that cannot be deleted does not stop the work of the night
      perform app.log(null, v_id, 'account-deleted');
      delete from auth.users where id = v_id;
      v_gone := v_gone + 1;
    exception when others then raise warning 'An account could not be deleted (%).', sqlerrm;
    end;
  end loop;
  return jsonb_build_object('snapshots', v_made, 'snapshots_removed', v_snapshots, 'versions_removed', v_versions, 'accounts_deleted', v_gone);
end $$;

-- After the database itself has been returned to an older copy: every device then compares its whole record again
create function app.after_database_restore() returns integer language plpgsql security definer set search_path = '' as $$
declare v_n integer;
begin
  update public.sync_metadata set epoch = epoch + 1;
  get diagnostics v_n = row_count;
  return v_n;
end $$;

do $$
begin
  create extension if not exists pg_cron;
  perform cron.schedule('ctrl-jrf-nightly', '35 20 * * *', 'select app.nightly()');            -- 02:05 in India
exception when others then
  raise notice 'The nightly work could not be scheduled here (%). Snapshots are still taken before the first change of each day.', sqlerrm;
end $$;

-- ---------------------------------------------------------------- files: weekly copies of the owner's workspace
do $$
begin
  if to_regclass('storage.buckets') is null then return; end if;
  insert into storage.buckets (id, name, public, file_size_limit) values ('backups', 'backups', false, 26214400) on conflict (id) do nothing;
  execute $p$create policy backups_read on storage.objects for select to authenticated using (bucket_id = 'backups' and (storage.foldername(name))[1] = (select app.uid())::text and (select app.is_owner()))$p$;
  execute $p$create policy backups_write on storage.objects for insert to authenticated with check (bucket_id = 'backups' and (storage.foldername(name))[1] = (select app.uid())::text and (select app.is_owner()))$p$;
  execute $p$create policy backups_remove on storage.objects for delete to authenticated using (bucket_id = 'backups' and (storage.foldername(name))[1] = (select app.uid())::text and (select app.is_owner()))$p$;
exception when others then
  raise notice 'The bucket for weekly files could not be prepared here (%). Everything else works without it.', sqlerrm;
end $$;

-- ---------------------------------------------------------------- final permissions
-- Functions are open to everyone when they are created. This closes all of them and opens the interface again, one role at a time.
do $$
declare f record;
begin
  for f in select p.oid::regprocedure as sig, n.nspname, p.proname from pg_catalog.pg_proc p join pg_catalog.pg_namespace n on n.oid = p.pronamespace
           where n.nspname = 'app' or (n.nspname = 'public' and p.proname = any (array['platform_info', 'device_revoked', 'open_session', 'close_session', 'list_devices', 'rename_device', 'revoke_device', 'revoke_other_devices',
             'update_profile', 'request_deletion', 'cancel_deletion', 'list_activity', 'sync_pull', 'sync_push', 'list_conflicts', 'resolve_conflict', 'record_history', 'list_versions', 'restore_record',
             'list_snapshots', 'create_snapshot', 'delete_snapshot', 'compare_snapshot', 'snapshot_records', 'restore_snapshot', 'export_account', 'begin_move', 'put_move', 'finish_move', 'undo_move', 'list_moves',
             'owner_overview', 'owner_students', 'owner_student', 'owner_invite', 'owner_invitations', 'owner_withdraw_invitation', 'owner_set_status', 'owner_save_enrollment', 'owner_snapshot', 'owner_compare',
             'owner_restore', 'owner_export', 'owner_save_settings', 'owner_activity'])) loop
    execute format('revoke all on function %s from public, anon, authenticated, service_role', f.sig);
    if f.nspname = 'public' then execute format('grant execute on function %s to authenticated', f.sig); end if;
  end loop;
end $$;
grant execute on function public.platform_info(), public.device_revoked(uuid, uuid) to anon;
grant execute on function app.uid(), app.session_id(), app.is_owner() to authenticated;
