-- ctrl + JRF, central database. Part 2 of 4: accounts, registration, devices.
--
-- Functions in the schema `app` are internal. Functions in `public` are the interface of the website; each of them
-- begins with app.enter, which refuses anyone who is not signed in, whose account is not active, or whose device has
-- been signed out. An error carries a short code that the website turns into a sentence.

create function app.fail(p_code text, p_hint text default '') returns void language plpgsql set search_path = '' as $$
begin
  raise exception '%', p_code using errcode = 'P0001', hint = p_hint;
end $$;

create function app.log(p_actor uuid, p_subject uuid, p_action text, p_detail jsonb default '{}') returns void
language sql security definer set search_path = '' as $$
  insert into public.audit_log (actor, subject, action, detail) values (p_actor, p_subject, p_action, coalesce(p_detail, '{}'))
$$;

create function app.role_of(p_uid uuid) returns text language sql stable security definer set search_path = '' as $$
  select case when bool_or(role = 'owner') then 'owner' when count(*) > 0 then 'student' else '' end
  from public.user_roles where user_id = p_uid
$$;

-- The door of every function. p_also names further states of the account that are let in.
create function app.enter(p_device uuid, p_also text[] default '{}') returns uuid
language plpgsql stable security definer set search_path = '' as $$
declare
  v_uid uuid := app.uid(); v_status text; v_revoked timestamptz;
begin
  if v_uid is null then perform app.fail('signed-out'); end if;
  select status into v_status from public.profiles where user_id = v_uid;
  if v_status is null then perform app.fail('device-unknown'); end if;
  if v_status <> 'active' and not (v_status = any (p_also)) then perform app.fail('account-' || v_status); end if;
  select revoked_at into v_revoked from public.devices where user_id = v_uid and id = p_device;
  if not found then perform app.fail('device-unknown'); end if;
  if v_revoked is not null then perform app.fail('device-revoked'); end if;
  return v_uid;
end $$;

create function app.enter_owner(p_device uuid) returns uuid
language plpgsql stable security definer set search_path = '' as $$
declare v_uid uuid := app.enter(p_device);
begin
  if app.role_of(v_uid) <> 'owner' then perform app.fail('not-owner'); end if;
  return v_uid;
end $$;

-- ---------------------------------------------------------------- the owner
-- Run once in the SQL editor of the project, after the owner's account has been created on the website:
--   select app.make_owner('address of the owner');
create function app.make_owner(p_email text) returns text
language plpgsql security definer set search_path = '' as $$
declare v_id uuid; v_email text; v_name text;
begin
  select id, email, coalesce(raw_user_meta_data ->> 'full_name', raw_user_meta_data ->> 'name', '') into v_id, v_email, v_name
  from auth.users where lower(email) = lower(trim(p_email)) and email_confirmed_at is not null;
  if v_id is null then
    raise exception 'No confirmed account uses this address. Create the account on the website, confirm the address, then run this again.';
  end if;
  insert into public.profiles (user_id, email, display_name, status) values (v_id, v_email, left(v_name, 80), 'active')
    on conflict (user_id) do update set status = 'active', leave_at = null, leave_by = null, updated_at = now();
  insert into public.sync_metadata (user_id) values (v_id) on conflict do nothing;
  insert into public.user_roles (user_id, role) values (v_id, 'owner') on conflict do nothing;
  perform app.log(null, v_id, 'owner-appointed');
  return 'The account ' || v_email || ' is now the owner.';
end $$;

create function app.remove_owner(p_email text) returns text
language plpgsql security definer set search_path = '' as $$
declare v_id uuid;
begin
  select id into v_id from auth.users where lower(email) = lower(trim(p_email));
  if v_id is null then raise exception 'No account uses this address.'; end if;
  if (select count(*) from public.user_roles where role = 'owner' and user_id <> v_id) = 0 then
    raise exception 'This is the only owner. Appoint another one first.';
  end if;
  delete from public.user_roles where user_id = v_id and role = 'owner';
  insert into public.user_roles (user_id, role) values (v_id, 'student') on conflict do nothing;
  perform app.log(null, v_id, 'owner-removed');
  return 'The account ' || p_email || ' is no longer an owner.';
end $$;

-- ---------------------------------------------------------------- registration of students
create function app.code_hash(p_code text) returns text language sql immutable set search_path = '' as $$
  select encode(sha256(convert_to('ctrl-jrf|' || upper(regexp_replace(coalesce(p_code, ''), '[^A-Za-z0-9]', '', 'g')), 'UTF8')), 'hex')
$$;

create function app.admit(p_uid uuid, p_by uuid, p_cohort text default '', p_name text default '') returns void
language plpgsql security definer set search_path = '' as $$
begin
  update public.profiles set status = 'active', leave_at = null, leave_by = null, updated_at = now(),
    display_name = case when display_name = '' then left(coalesce(p_name, ''), 80) else display_name end
  where user_id = p_uid;
  if app.role_of(p_uid) = '' then insert into public.user_roles (user_id, role, granted_by) values (p_uid, 'student', p_by); end if;
  if app.role_of(p_uid) = 'student' then
    insert into public.student_enrollments (user_id, cohort, enrolled_by) values (p_uid, left(coalesce(p_cohort, ''), 80), p_by)
      on conflict (user_id) do update set ended_at = null,
        cohort = case when excluded.cohort <> '' then excluded.cohort else student_enrollments.cohort end;
  end if;
end $$;

create function app.accept_invitation(p_uid uuid, p_email text, p_code text) returns boolean
language plpgsql security definer set search_path = '' as $$
declare v public.invitations;
begin
  select * into v from public.invitations i
  where i.used_at is null and i.revoked_at is null and i.expires_at > now()
    and (i.email = '' or lower(i.email) = lower(p_email))
    and (i.email <> '' or (coalesce(p_code, '') <> '' and i.code_hash = app.code_hash(p_code)))
  order by (coalesce(p_code, '') <> '' and i.code_hash = app.code_hash(p_code)) desc, i.created_at desc
  limit 1 for update;
  if not found then return false; end if;
  update public.invitations set used_by = p_uid, used_at = now() where id = v.id;
  perform app.admit(p_uid, v.created_by, v.cohort, v.display_name);
  perform app.log(p_uid, p_uid, 'invitation-accepted', jsonb_build_object('invitation', v.id, 'cohort', v.cohort));
  return true;
end $$;

-- What the sign-in screen may know before anyone has signed in
create function public.platform_info() returns jsonb language sql stable security definer set search_path = '' as $$
  select jsonb_build_object('registration', registration) from public.platform_settings
$$;

-- Tells a browser whose session has ended whether it was signed out from another device. Both numbers are random and known
-- only to that browser and to the account, so the answer says nothing to anyone else.
create function public.device_revoked(p_user uuid, p_device uuid) returns boolean language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.devices where user_id = p_user and id = p_device and revoked_at is not null)
$$;

-- ---------------------------------------------------------------- one session on one device
create function app.account_state(p_uid uuid, p_device uuid) returns jsonb language sql stable security definer set search_path = '' as $$
  select jsonb_strip_nulls(jsonb_build_object(
    'user', p.user_id, 'status', p.status, 'name', p.display_name, 'email', p.email, 'role', app.role_of(p.user_id),
    'leave_at', p.leave_at, 'leave_own', case when p.status = 'leaving' then p.leave_by = p.user_id end, 'since', p.created_at, 'now', now(),
    'student_no', e.student_no, 'cohort', nullif(e.cohort, ''),
    'rev', coalesce(m.rev, 0), 'epoch', coalesce(m.epoch, 1), 'changed_at', m.changed_at,
    'conflicts', (select count(*) from public.sync_conflicts c where c.user_id = p.user_id and c.resolved_at is null),
    'snapshot_at', (select max(created_at) from public.backup_snapshots b where b.user_id = p.user_id),
    'device_name', d.name, 'last_sync_at', d.last_sync_at,
    'registration', s.registration, 'time_zone', s.time_zone, 'leave_days', s.leave_days,
    'waiting', case when app.role_of(p.user_id) = 'owner' then (select count(*) from public.profiles where status = 'pending') end))
  from public.profiles p
  cross join public.platform_settings s
  left join public.sync_metadata m on m.user_id = p.user_id
  left join public.student_enrollments e on e.user_id = p.user_id
  left join public.devices d on d.user_id = p.user_id and d.id = p_device
  where p.user_id = p_uid
$$;

create function public.open_session(p_device uuid, p_name text default '', p_platform text default '', p_invite text default null) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare
  v_uid uuid := app.uid(); u record; v_status text; v_new boolean; v_mode text;
begin
  if v_uid is null then perform app.fail('signed-out'); end if;
  if p_device is null then perform app.fail('device-unknown'); end if;
  select email, email_confirmed_at, coalesce(raw_user_meta_data ->> 'full_name', raw_user_meta_data ->> 'name', raw_user_meta_data ->> 'display_name', '') as name
    into u from auth.users where id = v_uid;
  if not found then perform app.fail('signed-out'); end if;
  if u.email_confirmed_at is null then perform app.fail('email-unconfirmed'); end if;

  insert into public.profiles (user_id, email, display_name, last_seen_at) values (v_uid, u.email, left(u.name, 80), now())
    on conflict (user_id) do update set email = excluded.email, last_seen_at = now()
    returning status, xmax = 0 into v_status, v_new;
  insert into public.sync_metadata (user_id) values (v_uid) on conflict do nothing;
  if v_new then perform app.log(v_uid, v_uid, 'account-created'); end if;

  if v_status = 'pending' then
    select registration into v_mode from public.platform_settings;
    if app.accept_invitation(v_uid, u.email, p_invite) then v_status := 'active';
    elsif v_mode = 'open' then perform app.admit(v_uid, null); v_status := 'active';
    elsif coalesce(p_invite, '') <> '' then
      return app.account_state(v_uid, p_device) || jsonb_build_object('invitation', 'invalid');
    end if;
  end if;
  if v_status not in ('active', 'leaving') then return app.account_state(v_uid, p_device); end if;

  insert into public.devices as d (user_id, id, name, platform, session_id) values (v_uid, p_device, left(coalesce(p_name, ''), 80), left(coalesce(p_platform, ''), 80), app.session_id())
    on conflict (user_id, id) do update set session_id = excluded.session_id, last_seen_at = now(), revoked_at = null, signed_out_at = null,
      platform = excluded.platform, name = case when d.name = '' then excluded.name else d.name end
    returning xmax = 0 into v_new;
  if v_new then perform app.log(v_uid, v_uid, 'device-added', jsonb_build_object('device', left(coalesce(p_name, ''), 80))); end if;
  return app.account_state(v_uid, p_device);
end $$;

create function public.close_session(p_device uuid) returns void language plpgsql security definer set search_path = '' as $$
declare v_uid uuid := app.enter(p_device, '{leaving,paused}');
begin
  update public.devices set signed_out_at = now() where user_id = v_uid and id = p_device;
end $$;

create function public.list_devices(p_device uuid) returns jsonb language plpgsql stable security definer set search_path = '' as $$
declare v_uid uuid := app.enter(p_device, '{leaving}');
begin
  return coalesce((select jsonb_agg(jsonb_build_object('id', id, 'name', name, 'platform', platform, 'this', id = p_device, 'since', created_at,
      'seen_at', last_seen_at, 'sync_at', last_sync_at, 'signed_out_at', signed_out_at, 'revoked_at', revoked_at) order by (id = p_device) desc, last_seen_at desc)
    from public.devices where user_id = v_uid and (revoked_at is null or revoked_at > now() - interval '30 days')), '[]');
end $$;

create function public.rename_device(p_device uuid, p_target uuid, p_name text) returns void language plpgsql security definer set search_path = '' as $$
declare v_uid uuid := app.enter(p_device);
begin
  if trim(coalesce(p_name, '')) = '' then perform app.fail('name-missing'); end if;
  update public.devices set name = left(trim(p_name), 80) where user_id = v_uid and id = p_target;
end $$;

-- Ends one session, or every session but the present one. The data functions refuse it from this moment; the renewal
-- of its sign-in fails because the session itself is removed from the authentication service.
create function app.end_session(p_uid uuid, p_target uuid) returns boolean language plpgsql security definer set search_path = '' as $$
declare v_session uuid; v_name text;
begin
  update public.devices set revoked_at = now() where user_id = p_uid and id = p_target and revoked_at is null returning session_id, name into v_session, v_name;
  if not found then return false; end if;
  if v_session is not null then
    insert into app.closed_sessions (session_id, user_id) values (v_session, p_uid) on conflict do nothing;
    begin
      delete from auth.sessions where id = v_session and user_id = p_uid;
    exception when insufficient_privilege or undefined_table then null;
    end;
  end if;
  perform app.log(app.uid(), p_uid, 'device-signed-out', jsonb_build_object('device', v_name));
  return true;
end $$;

create function public.revoke_device(p_device uuid, p_target uuid) returns boolean language plpgsql security definer set search_path = '' as $$
declare v_uid uuid := app.enter(p_device, '{leaving}');
begin
  if p_target = p_device then perform app.fail('same-device'); end if;
  return app.end_session(v_uid, p_target);
end $$;

create function public.revoke_other_devices(p_device uuid) returns integer language plpgsql security definer set search_path = '' as $$
declare v_uid uuid := app.enter(p_device, '{leaving}'); v_id uuid; n integer := 0;
begin
  for v_id in select id from public.devices where user_id = v_uid and id <> p_device and revoked_at is null loop
    if app.end_session(v_uid, v_id) then n := n + 1; end if;
  end loop;
  return n;
end $$;

-- ---------------------------------------------------------------- the account itself
create function public.update_profile(p_device uuid, p_name text) returns void language plpgsql security definer set search_path = '' as $$
declare v_uid uuid := app.enter(p_device);
begin
  update public.profiles set display_name = left(trim(coalesce(p_name, '')), 80), updated_at = now() where user_id = v_uid;
end $$;

create function public.request_deletion(p_device uuid) returns jsonb language plpgsql security definer set search_path = '' as $$
declare v_uid uuid := app.enter(p_device); v_days integer; v_at timestamptz;
begin
  if app.role_of(v_uid) = 'owner' then perform app.fail('owner-stays'); end if;
  select leave_days into v_days from public.platform_settings;
  v_at := now() + make_interval(days => v_days);
  update public.profiles set status = 'leaving', leave_at = v_at, leave_by = v_uid, updated_at = now() where user_id = v_uid;
  perform app.log(v_uid, v_uid, 'deletion-requested', jsonb_build_object('on', v_at));
  return app.account_state(v_uid, p_device);
end $$;

-- Only a request of one's own can be taken back. An account that the owner has closed stays closed until the owner admits it again.
create function public.cancel_deletion(p_device uuid) returns jsonb language plpgsql security definer set search_path = '' as $$
declare v_uid uuid := app.enter(p_device, '{leaving}');
begin
  update public.profiles set status = 'active', leave_at = null, leave_by = null, updated_at = now() where user_id = v_uid and status = 'leaving' and leave_by = v_uid;
  if found then perform app.log(v_uid, v_uid, 'deletion-cancelled');
  elsif exists (select 1 from public.profiles where user_id = v_uid and status = 'leaving') then perform app.fail('account-leaving'); end if;
  return app.account_state(v_uid, p_device);
end $$;

create function public.list_activity(p_device uuid, p_before bigint default null, p_limit integer default 50) returns jsonb
language plpgsql stable security definer set search_path = '' as $$
declare v_uid uuid := app.enter(p_device, '{leaving}');
begin
  return coalesce((select jsonb_agg(jsonb_build_object('id', id, 'at', at, 'action', action, 'detail', detail, 'by_owner', actor is not null and actor <> v_uid) order by id desc)
    from (select * from public.audit_log where subject = v_uid and (p_before is null or id < p_before) order by id desc limit least(greatest(p_limit, 1), 200)) a), '[]');
end $$;
