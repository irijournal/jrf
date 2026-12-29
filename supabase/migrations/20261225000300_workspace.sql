-- ctrl + JRF, central database. Part 3 of 4: synchronisation, history, backups and the move of browser data.
--
-- Every change carries the version it was made from. When the stored version is a different one, nothing is
-- overwritten: the function hands back the stored version and the device joins the two before it tries again. Changes
-- of one account are written one after another, so their numbers (rev) have no gaps for a reader.
--
-- A snapshot costs one row. It remembers a change number, and from then on every version that was valid at that
-- number is set aside when it is replaced. The state of any snapshot can therefore be read, compared and restored.

create function app.known(p_collection text) returns boolean language sql immutable set search_path = '' as $$
  select p_collection in ('study_progress', 'bookmarks', 'notes', 'saved_questions', 'test_attempts', 'user_preferences')
$$;

-- Sets aside a version that is about to be replaced: always when a snapshot needs it, and otherwise when it is a note
-- or a saved question that is being deleted, or that was last changed more than ten minutes ago or on another device.
create function app.keep_version(r public.records, p_until bigint, p_snapshot_rev bigint, p_device uuid, p_deleting boolean) returns void
language plpgsql security definer set search_path = '' as $$
begin
  if r.rev <= p_snapshot_rev or (r.collection in ('notes', 'saved_questions') and r.data is not null
      and (p_deleting or r.updated_at < now() - interval '10 minutes' or r.device_id is distinct from p_device)) then
    insert into public.record_versions (user_id, collection, kind, key, rev, until_rev, version, data, updated_at, device_id)
    values (r.user_id, r.collection, r.kind, r.key, r.rev, p_until, r.version, r.data, r.updated_at, r.device_id);
  end if;
end $$;

-- ---------------------------------------------------------------- snapshots
create function app.snapshot(p_uid uuid, p_device uuid, p_kind text, p_label text default '') returns uuid
language plpgsql security definer set search_path = '' as $$
declare v_rev bigint; v_id uuid; v_counts jsonb; v_bytes bigint;
begin
  select rev into v_rev from public.sync_metadata where user_id = p_uid for update;
  select coalesce(jsonb_object_agg(collection, n), '{}'), coalesce(sum(b), 0) into v_counts, v_bytes
    from (select collection, count(*) as n, sum(octet_length(data::text)) as b from public.records where user_id = p_uid and data is not null group by collection) c;
  insert into public.backup_snapshots (user_id, rev, kind, label, counts, bytes, device_id, created_by)
    values (p_uid, v_rev, p_kind, left(coalesce(p_label, ''), 120), v_counts, v_bytes, p_device, app.uid()) returning id into v_id;
  update public.sync_metadata set snapshot_rev = v_rev where user_id = p_uid;
  return v_id;
end $$;

-- Today's snapshot, taken before the first change of a day and once a night, when something has changed since the last one
create function app.snapshot_of_the_day(p_uid uuid, p_device uuid default null) returns uuid
language plpgsql security definer set search_path = '' as $$
declare v_zone text; m public.sync_metadata;
begin
  select * into m from public.sync_metadata where user_id = p_uid;
  if m.rev = 0 or m.rev = m.snapshot_rev then return null; end if;
  select time_zone into v_zone from public.platform_settings;
  if exists (select 1 from public.backup_snapshots where user_id = p_uid and kind = 'daily'
             and (created_at at time zone v_zone)::date = (now() at time zone v_zone)::date) then return null; end if;
  return app.snapshot(p_uid, p_device, 'daily');
end $$;

-- The workspace as it was at change number p_rev
create function app.state_at(p_uid uuid, p_rev bigint) returns table (collection text, kind text, key text, data jsonb)
language sql stable security definer set search_path = '' as $$
  select r.collection, r.kind, r.key, r.data from public.records r where r.user_id = p_uid and r.rev <= p_rev and r.data is not null
  union all
  select v.collection, v.kind, v.key, v.data from public.record_versions v where v.user_id = p_uid and v.rev <= p_rev and v.until_rev > p_rev and v.data is not null
$$;

-- p_mode 'exact' returns the chosen areas to the snapshot; 'missing' only brings back what has been deleted since
create function app.restore(p_uid uuid, p_device uuid, p_snapshot uuid, p_collections text[], p_mode text) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare s public.backup_snapshots; m public.sync_metadata; v_before uuid; v_n integer; v_areas text[];
begin
  if p_mode not in ('exact', 'missing') then perform app.fail('bad-request'); end if;
  select * into m from public.sync_metadata where user_id = p_uid for update;
  select * into s from public.backup_snapshots where id = p_snapshot and user_id = p_uid;
  if not found then perform app.fail('snapshot-unknown'); end if;
  v_areas := coalesce(p_collections, array['study_progress', 'bookmarks', 'notes', 'saved_questions', 'test_attempts', 'user_preferences']);
  v_before := app.snapshot(p_uid, p_device, 'before-restore');
  with target as (
    select * from app.state_at(p_uid, s.rev) t where t.collection = any (v_areas)
  ), present as (
    select * from public.records r where r.user_id = p_uid and r.collection = any (v_areas)
  ), plan as (
    select coalesce(t.collection, c.collection) as collection, coalesce(t.kind, c.kind) as kind, coalesce(t.key, c.key) as key, t.data,
      m.rev + row_number() over (order by coalesce(t.collection, c.collection), coalesce(t.kind, c.kind), coalesce(t.key, c.key)) as rev
    from target t full join present c on c.collection = t.collection and c.kind = t.kind and c.key = t.key
    where t.data is distinct from c.data and (p_mode = 'exact' or c.data is null)
  ), kept as (
    insert into public.record_versions (user_id, collection, kind, key, rev, until_rev, version, data, updated_at, device_id)
    select c.user_id, c.collection, c.kind, c.key, c.rev, p.rev, c.version, c.data, c.updated_at, c.device_id
    from plan p join present c on c.collection = p.collection and c.kind = p.kind and c.key = p.key
  ), put as (
    insert into public.records as r (collection, user_id, kind, key, data, version, rev, device_id, deleted_at)
    select collection, p_uid, kind, key, data, 1, rev, p_device, case when data is null then now() end from plan
    on conflict (collection, user_id, kind, key) do update set data = excluded.data, version = r.version + 1, rev = excluded.rev,
      updated_at = now(), device_id = excluded.device_id, deleted_at = excluded.deleted_at
    returning 1
  ) select count(*) into v_n from put;
  update public.sync_metadata set rev = m.rev + v_n, changed_at = now(), changed_by = p_device where user_id = p_uid;
  perform app.log(app.uid(), p_uid, 'backup-restored', jsonb_build_object('from', s.created_at, 'areas', to_jsonb(v_areas), 'mode', p_mode, 'changed', v_n, 'before', v_before));
  return jsonb_build_object('changed', v_n, 'before', v_before, 'rev', m.rev + v_n);
end $$;

create function app.compare(p_uid uuid, p_snapshot uuid) returns jsonb language plpgsql stable security definer set search_path = '' as $$
declare v_rev bigint;
begin
  select rev into v_rev from public.backup_snapshots where id = p_snapshot and user_id = p_uid;
  if not found then perform app.fail('snapshot-unknown'); end if;
  return coalesce((select jsonb_object_agg(collection, jsonb_build_object('same', same, 'lost', lost, 'changed', changed, 'newer', newer)) from (
    select coalesce(t.collection, c.collection) as collection,
      count(*) filter (where t.data = c.data) as same, count(*) filter (where c.data is null) as lost,
      count(*) filter (where t.data <> c.data) as changed, count(*) filter (where t.data is null) as newer
    from app.state_at(p_uid, v_rev) t
    full join (select * from public.records r where r.user_id = p_uid and r.data is not null) c on c.collection = t.collection and c.kind = t.kind and c.key = t.key
    where coalesce(t.kind, c.kind) <> 'view'   -- the pages opened last change all the time and are nothing to decide about
    group by 1) x), '{}');
end $$;

-- ---------------------------------------------------------------- pull and push
create function public.sync_pull(p_device uuid, p_since bigint default 0, p_limit integer default 1000) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare v_uid uuid := app.enter(p_device, '{leaving}'); m public.sync_metadata; v_rows jsonb; v_last bigint; v_n integer; v_limit integer := least(greatest(coalesce(p_limit, 1000), 1), 2000);
begin
  select * into m from public.sync_metadata where user_id = v_uid;
  select jsonb_agg(jsonb_build_array(collection, kind, key, version, rev, data, round(extract(epoch from updated_at) * 1000), device_id) order by rev), max(rev), count(*)
    into v_rows, v_last, v_n
    from (select * from public.records r where r.user_id = v_uid and r.rev > coalesce(p_since, 0) and r.rev <= m.rev
          and (coalesce(p_since, 0) > 0 or r.data is not null) order by r.rev limit v_limit) x;
  if v_n < v_limit then
    update public.devices set last_sync_at = now(), last_seen_at = now(), last_rev = m.rev where user_id = v_uid and id = p_device;
  end if;
  return jsonb_build_object('rows', coalesce(v_rows, '[]'), 'rev', case when v_n < v_limit then m.rev else v_last end, 'more', v_n = v_limit, 'epoch', m.epoch,
    'conflicts', (select count(*) from public.sync_conflicts where user_id = v_uid and resolved_at is null));
end $$;

-- p_changes: [{ c collection, k kind, i key, b version it was made from (0 for a new record), d data or null, x a second version to keep }]
-- answer per change: [position, 'ok', version, rev] | [position, 'conflict', version, rev, data, time, device] | [position, 'refused', reason]
create function public.sync_push(p_device uuid, p_changes jsonb, p_push uuid default null) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare
  v_uid uuid := app.enter(p_device); m public.sync_metadata; x record; cur public.records; v_out jsonb := '[]'; v_rev bigint; v_count bigint; v_max integer; v_data jsonb; v_version integer;
begin
  if jsonb_typeof(p_changes) is distinct from 'array' then perform app.fail('bad-request'); end if;
  if jsonb_array_length(p_changes) > 1000 then perform app.fail('too-many'); end if;
  perform app.snapshot_of_the_day(v_uid, p_device);
  select * into m from public.sync_metadata where user_id = v_uid for update;
  v_rev := m.rev;
  if p_push is not null then                             -- the same parcel again, because its answer was lost
    select results into v_out from app.pushes where user_id = v_uid and id = p_push;
    if found then
      return jsonb_build_object('results', v_out, 'rev', m.rev, 'epoch', m.epoch, 'conflicts', (select count(*) from public.sync_conflicts where user_id = v_uid and resolved_at is null));
    end if;
    v_out := '[]';
  end if;
  for x in select (n - 1)::integer as n, e ->> 'c' as c, e ->> 'k' as k, e ->> 'i' as i, coalesce((e ->> 'b')::integer, 0) as b, e -> 'd' as d, e -> 'x' as other
           from jsonb_array_elements(p_changes) with ordinality t (e, n) order by n loop
    v_data := nullif(x.d, 'null');
    if not coalesce(app.known(x.c), false) or x.k is null or x.k !~ '^[a-z][a-z0-9-]{0,39}$' or x.i is null or char_length(x.i) not between 1 and 300 then
      v_out := v_out || jsonb_build_array(jsonb_build_array(x.n, 'refused', 'bad-record')); continue;
    end if;
    if octet_length(v_data::text) > 1000000 then v_out := v_out || jsonb_build_array(jsonb_build_array(x.n, 'refused', 'too-large')); continue; end if;
    select * into cur from public.records where collection = x.c and user_id = v_uid and kind = x.k and key = x.i;
    if not found then
      if v_data is null then v_out := v_out || jsonb_build_array(jsonb_build_array(x.n, 'ok', 0, v_rev)); continue; end if;
      if v_count is null then
        select count(*) into v_count from public.records where user_id = v_uid and data is not null;
        select max_records into v_max from public.platform_settings;
      end if;
      if v_count >= v_max then v_out := v_out || jsonb_build_array(jsonb_build_array(x.n, 'refused', 'full')); continue; end if;
      v_rev := v_rev + 1; v_count := v_count + 1; v_version := 1;
      insert into public.records (collection, user_id, kind, key, data, version, rev, device_id) values (x.c, v_uid, x.k, x.i, v_data, 1, v_rev, p_device);
    elsif cur.data is not distinct from v_data then
      v_version := cur.version;                          -- the same content has already arrived, for example after a lost answer
      if x.other is null then v_out := v_out || jsonb_build_array(jsonb_build_array(x.n, 'ok', cur.version, cur.rev, cur.device_id)); continue; end if;
    elsif cur.version <> x.b then
      v_out := v_out || jsonb_build_array(jsonb_build_array(x.n, 'conflict', cur.version, cur.rev, cur.data, round(extract(epoch from cur.updated_at) * 1000), cur.device_id)); continue;
    else
      v_rev := v_rev + 1; v_version := cur.version + 1;
      perform app.keep_version(cur, v_rev, m.snapshot_rev, p_device, v_data is null);
      update public.records set data = v_data, version = v_version, rev = v_rev, updated_at = now(), device_id = p_device, deleted_at = case when v_data is null then now() end
        where collection = x.c and user_id = v_uid and kind = x.k and key = x.i;
    end if;
    if x.other is not null and x.other <> 'null' then
      insert into public.sync_conflicts (user_id, collection, kind, key, other, other_device)
      select v_uid, x.c, x.k, x.i, x.other -> 'd', nullif(x.other ->> 'v', '')::uuid
      where not exists (select 1 from public.sync_conflicts where user_id = v_uid and collection = x.c and kind = x.k and key = x.i and other = x.other -> 'd' and resolved_at is null);
    end if;
    v_out := v_out || jsonb_build_array(jsonb_build_array(x.n, 'ok', v_version, v_rev));
  end loop;
  if v_rev > m.rev then update public.sync_metadata set rev = v_rev, changed_at = now(), changed_by = p_device where user_id = v_uid; end if;
  update public.devices set last_sync_at = now(), last_seen_at = now() where user_id = v_uid and id = p_device;
  if p_push is not null then
    insert into app.pushes (user_id, id, results) values (v_uid, p_push,
      (select coalesce(jsonb_agg(case when e ->> 1 = 'conflict' then jsonb_build_array(e -> 0, e -> 1) else e end order by n), '[]') from jsonb_array_elements(v_out) with ordinality t (e, n)));
  end if;
  return jsonb_build_object('results', v_out, 'rev', v_rev, 'epoch', m.epoch,
    'conflicts', (select count(*) from public.sync_conflicts where user_id = v_uid and resolved_at is null));
end $$;

-- ---------------------------------------------------------------- two versions of one record
create function public.list_conflicts(p_device uuid) returns jsonb language plpgsql stable security definer set search_path = '' as $$
declare v_uid uuid := app.enter(p_device);
begin
  return coalesce((select jsonb_agg(jsonb_build_object('id', c.id, 'c', c.collection, 'k', c.kind, 'i', c.key, 'at', c.created_at,
      'other', c.other, 'other_device', od.name, 'now', r.data, 'now_at', r.updated_at, 'now_device', rd.name) order by c.created_at desc)
    from public.sync_conflicts c
    left join public.records r on r.collection = c.collection and r.user_id = c.user_id and r.kind = c.kind and r.key = c.key
    left join public.devices od on od.user_id = c.user_id and od.id = c.other_device
    left join public.devices rd on rd.user_id = c.user_id and rd.id = r.device_id
    where c.user_id = v_uid and c.resolved_at is null), '[]');
end $$;

-- p_choice: 'kept' leaves the version in use, 'other' puts the second one in its place, 'both' stores p_data, a text made of the two
create function public.resolve_conflict(p_device uuid, p_id uuid, p_choice text, p_data jsonb default null) returns void
language plpgsql security definer set search_path = '' as $$
declare v_uid uuid := app.enter(p_device); c public.sync_conflicts; cur public.records; m public.sync_metadata; v_data jsonb;
begin
  if p_choice not in ('kept', 'other', 'both') or (p_choice = 'both' and nullif(p_data, 'null') is null) then perform app.fail('bad-request'); end if;
  select * into m from public.sync_metadata where user_id = v_uid for update;
  select * into c from public.sync_conflicts where id = p_id and user_id = v_uid and resolved_at is null for update;
  if not found then perform app.fail('conflict-unknown'); end if;
  if p_choice <> 'kept' then
    v_data := case when p_choice = 'other' then c.other else p_data end;
    select * into cur from public.records where collection = c.collection and user_id = v_uid and kind = c.kind and key = c.key;
    if found then
      if cur.data is distinct from v_data then
        insert into public.record_versions (user_id, collection, kind, key, rev, until_rev, version, data, updated_at, device_id)
          values (cur.user_id, cur.collection, cur.kind, cur.key, cur.rev, m.rev + 1, cur.version, cur.data, cur.updated_at, cur.device_id);
        update public.records set data = v_data, version = version + 1, rev = m.rev + 1, updated_at = now(), device_id = p_device, deleted_at = null
          where collection = c.collection and user_id = v_uid and kind = c.kind and key = c.key;
      end if;
    else
      insert into public.records (collection, user_id, kind, key, data, version, rev, device_id) values (c.collection, v_uid, c.kind, c.key, v_data, 1, m.rev + 1, p_device);
    end if;
    update public.sync_metadata set rev = m.rev + 1, changed_at = now(), changed_by = p_device where user_id = v_uid;
  end if;
  update public.sync_conflicts set resolved_at = now(), resolution = p_choice where id = p_id;
  perform app.log(v_uid, v_uid, 'versions-settled', jsonb_build_object('kind', c.kind, 'choice', p_choice));
end $$;

-- ---------------------------------------------------------------- history of one record
create function public.record_history(p_device uuid, p_collection text, p_kind text, p_key text) returns jsonb
language plpgsql stable security definer set search_path = '' as $$
declare v_uid uuid := app.enter(p_device);
begin
  return coalesce((select jsonb_agg(jsonb_build_object('rev', h.rev, 'version', h.version, 'at', h.updated_at, 'data', h.data, 'device', d.name, 'now', h.now) order by h.rev desc)
    from (select rev, version, updated_at, data, device_id, true as now from public.records where collection = p_collection and user_id = v_uid and kind = p_kind and key = p_key
          union all
          select rev, version, updated_at, data, device_id, false from public.record_versions where user_id = v_uid and collection = p_collection and kind = p_kind and key = p_key) h
    left join public.devices d on d.user_id = v_uid and d.id = h.device_id), '[]');
end $$;

-- Notes and saved questions of which earlier or deleted versions are kept
create function public.list_versions(p_device uuid, p_limit integer default 60) returns jsonb
language plpgsql stable security definer set search_path = '' as $$
declare v_uid uuid := app.enter(p_device);
begin
  return coalesce((select jsonb_agg(jsonb_build_object('c', x.collection, 'k', x.kind, 'i', x.key, 'versions', x.n, 'at', x.at, 'deleted', x.data is null, 'data', coalesce(x.data, x.last)) order by x.at desc)
    from (select v.collection, v.kind, v.key, count(*) as n, r.updated_at as at, r.data, (array_agg(v.data order by v.rev desc) filter (where v.data is not null))[1] as last
          from public.record_versions v join public.records r on r.collection = v.collection and r.user_id = v.user_id and r.kind = v.kind and r.key = v.key
          where v.user_id = v_uid and v.collection in ('notes', 'saved_questions') and v.data is not null
          group by v.collection, v.kind, v.key, r.updated_at, r.data order by r.updated_at desc limit least(greatest(p_limit, 1), 200)) x), '[]');
end $$;

create function public.restore_record(p_device uuid, p_collection text, p_kind text, p_key text, p_rev bigint) returns void
language plpgsql security definer set search_path = '' as $$
declare v_uid uuid := app.enter(p_device); m public.sync_metadata; v public.record_versions; cur public.records;
begin
  select * into m from public.sync_metadata where user_id = v_uid for update;
  select * into v from public.record_versions where user_id = v_uid and collection = p_collection and kind = p_kind and key = p_key and rev = p_rev;
  if not found then perform app.fail('version-unknown'); end if;
  select * into cur from public.records where collection = p_collection and user_id = v_uid and kind = p_kind and key = p_key;
  if cur.data is not distinct from v.data then return; end if;
  insert into public.record_versions (user_id, collection, kind, key, rev, until_rev, version, data, updated_at, device_id)
    values (v_uid, cur.collection, cur.kind, cur.key, cur.rev, m.rev + 1, cur.version, cur.data, cur.updated_at, cur.device_id);
  update public.records set data = v.data, version = version + 1, rev = m.rev + 1, updated_at = now(), device_id = p_device, deleted_at = case when v.data is null then now() end
    where collection = p_collection and user_id = v_uid and kind = p_kind and key = p_key;
  update public.sync_metadata set rev = m.rev + 1, changed_at = now(), changed_by = p_device where user_id = v_uid;
  perform app.log(v_uid, v_uid, 'version-restored', jsonb_build_object('kind', p_kind, 'from', v.updated_at));
end $$;

-- ---------------------------------------------------------------- backups of the account
create function public.list_snapshots(p_device uuid) returns jsonb language plpgsql stable security definer set search_path = '' as $$
declare v_uid uuid := app.enter(p_device, '{leaving}');
begin
  return coalesce((select jsonb_agg(jsonb_build_object('id', s.id, 'kind', s.kind, 'label', s.label, 'at', s.created_at, 'counts', s.counts, 'bytes', s.bytes, 'device', d.name,
      'by_owner', s.created_by is not null and s.created_by <> v_uid) order by s.created_at desc)
    from public.backup_snapshots s left join public.devices d on d.user_id = s.user_id and d.id = s.device_id where s.user_id = v_uid), '[]');
end $$;

create function public.create_snapshot(p_device uuid, p_label text default '', p_kind text default 'manual') returns uuid language plpgsql security definer set search_path = '' as $$
declare v_uid uuid := app.enter(p_device); v_id uuid;
begin
  if p_kind not in ('manual', 'before-import', 'before-move') then perform app.fail('bad-request'); end if;
  if (select count(*) from public.backup_snapshots where user_id = v_uid and kind = p_kind) >= 100 then perform app.fail('too-many-backups'); end if;
  v_id := app.snapshot(v_uid, p_device, p_kind, p_label);
  perform app.log(v_uid, v_uid, 'backup-made', jsonb_build_object('label', p_label, 'kind', p_kind));
  return v_id;
end $$;

create function public.delete_snapshot(p_device uuid, p_id uuid) returns void language plpgsql security definer set search_path = '' as $$
declare v_uid uuid := app.enter(p_device);
begin
  delete from public.backup_snapshots where id = p_id and user_id = v_uid and kind = 'manual';
  if not found then perform app.fail('snapshot-unknown'); end if;
  perform app.log(v_uid, v_uid, 'backup-deleted');
end $$;

create function public.compare_snapshot(p_device uuid, p_id uuid) returns jsonb language plpgsql stable security definer set search_path = '' as $$
declare v_uid uuid := app.enter(p_device, '{leaving}');
begin
  return app.compare(v_uid, p_id);
end $$;

-- The content of a snapshot, in pages. The restore test and the download of a backup read it.
create function public.snapshot_records(p_device uuid, p_id uuid, p_offset integer default 0, p_limit integer default 1000) returns jsonb
language plpgsql stable security definer set search_path = '' as $$
declare v_uid uuid := app.enter(p_device, '{leaving}'); v_rev bigint; v_rows jsonb; v_n integer; v_limit integer := least(greatest(p_limit, 1), 2000);
begin
  select rev into v_rev from public.backup_snapshots where id = p_id and user_id = v_uid;
  if not found then perform app.fail('snapshot-unknown'); end if;
  select jsonb_agg(jsonb_build_array(collection, kind, key, data)), count(*) into v_rows, v_n
    from (select * from app.state_at(v_uid, v_rev) order by collection, kind, key offset greatest(p_offset, 0) limit v_limit) x;
  return jsonb_build_object('rows', coalesce(v_rows, '[]'), 'more', v_n = v_limit);
end $$;

create function public.restore_snapshot(p_device uuid, p_id uuid, p_collections text[] default null, p_mode text default 'exact') returns jsonb
language plpgsql security definer set search_path = '' as $$
declare v_uid uuid := app.enter(p_device);
begin
  return app.restore(v_uid, p_device, p_id, p_collections, p_mode);
end $$;

-- Everything the database knows about the account apart from the records, for a complete export
create function public.export_account(p_device uuid) returns jsonb language plpgsql stable security definer set search_path = '' as $$
declare v_uid uuid := app.enter(p_device, '{leaving}');
begin
  return jsonb_build_object('account', app.account_state(v_uid, p_device), 'devices', public.list_devices(p_device), 'backups', public.list_snapshots(p_device),
    'activity', public.list_activity(p_device, null, 200), 'exported_at', now());
end $$;

-- ---------------------------------------------------------------- moving the data of a browser into the account
-- The records of the device are first stored as they are, apart from the workspace; then the joined result is pushed;
-- then the counts are compared here, in the database, before the move is called complete.
create function public.begin_move(p_device uuid) returns jsonb language plpgsql security definer set search_path = '' as $$
declare v_uid uuid := app.enter(p_device); v_batch uuid; v_snapshot uuid;
begin
  v_snapshot := app.snapshot(v_uid, p_device, 'before-move');
  insert into public.migration_batches (user_id, device_id, snapshot_id) values (v_uid, p_device, v_snapshot) returning id into v_batch;
  return jsonb_build_object('batch', v_batch, 'snapshot', v_snapshot);
end $$;

create function public.put_move(p_device uuid, p_batch uuid, p_rows jsonb) returns integer language plpgsql security definer set search_path = '' as $$
declare v_uid uuid := app.enter(p_device); v_n integer;
begin
  if not exists (select 1 from public.migration_batches where id = p_batch and user_id = v_uid and state = 'reading') then perform app.fail('move-unknown'); end if;
  insert into public.migration_records (batch_id, user_id, collection, kind, key, data)
    select p_batch, v_uid, e ->> 0, e ->> 1, e ->> 2, e -> 3 from jsonb_array_elements(p_rows) e where app.known(e ->> 0) and nullif(e -> 3, 'null') is not null
    on conflict (batch_id, collection, kind, key) do update set data = excluded.data;
  get diagnostics v_n = row_count;
  return v_n;
end $$;

create function public.finish_move(p_device uuid, p_batch uuid, p_result jsonb default '{}') returns jsonb language plpgsql security definer set search_path = '' as $$
declare v_uid uuid := app.enter(p_device); v_counts jsonb; v_missing jsonb; v_state text;
begin
  if not exists (select 1 from public.migration_batches where id = p_batch and user_id = v_uid and state in ('reading', 'merged')) then perform app.fail('move-unknown'); end if;
  select coalesce(jsonb_object_agg(collection, jsonb_build_object('read', n, 'present', present, 'identical', identical)), '{}') into v_counts from (
    select b.collection, count(*) as n, count(r.data) as present, count(*) filter (where r.data = b.data) as identical
    from public.migration_records b left join public.records r on r.collection = b.collection and r.user_id = v_uid and r.kind = b.kind and r.key = b.key
    where b.batch_id = p_batch group by b.collection) c;
  select coalesce(jsonb_agg(jsonb_build_array(collection, kind, key)), '[]') into v_missing from (
    select b.collection, b.kind, b.key from public.migration_records b left join public.records r on r.collection = b.collection and r.user_id = v_uid and r.kind = b.kind and r.key = b.key
    where b.batch_id = p_batch and r.data is null order by 1, 2, 3 limit 50) x;
  v_state := case when v_missing = '[]' and coalesce((p_result ->> 'test')::boolean, false) then 'verified' else 'merged' end;
  update public.migration_batches set state = v_state, counts = v_counts, result = coalesce(p_result, '{}'), finished_at = now() where id = p_batch;
  perform app.log(v_uid, v_uid, 'browser-data-moved', jsonb_build_object('state', v_state, 'counts', v_counts));
  return jsonb_build_object('state', v_state, 'counts', v_counts, 'missing', v_missing);
end $$;

create function public.undo_move(p_device uuid, p_batch uuid) returns jsonb language plpgsql security definer set search_path = '' as $$
declare v_uid uuid := app.enter(p_device); b public.migration_batches; v_result jsonb;
begin
  select * into b from public.migration_batches where id = p_batch and user_id = v_uid and state <> 'undone';
  if not found then perform app.fail('move-unknown'); end if;
  v_result := app.restore(v_uid, p_device, b.snapshot_id, null, 'exact');
  update public.migration_batches set state = 'undone', finished_at = now() where id = p_batch;
  perform app.log(v_uid, v_uid, 'move-undone');
  return v_result;
end $$;

create function public.list_moves(p_device uuid) returns jsonb language plpgsql stable security definer set search_path = '' as $$
declare v_uid uuid := app.enter(p_device);
begin
  return coalesce((select jsonb_agg(jsonb_build_object('id', b.id, 'at', b.created_at, 'state', b.state, 'counts', b.counts, 'device', d.name, 'this', b.device_id = p_device) order by b.created_at desc)
    from public.migration_batches b left join public.devices d on d.user_id = b.user_id and d.id = b.device_id where b.user_id = v_uid), '[]');
end $$;
