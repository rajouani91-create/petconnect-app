-- Ein Konto kann Halter:in und Praxismitglied zugleich sein (Umschalter in der App).
-- Bisher waren Praxiskonten von den Patienten-Einladungen der Halterseite ausgeschlossen. Diese Sperre entfällt:
-- Praxismitarbeitende mit eigenen Tieren können Einladungen einer Praxis (auch der eigenen) annehmen wie alle anderen.
-- Inhaltlich unverändert bis auf die entfernte Prüfung private.is_practice_account().

create or replace function public.owner_patient_invites()
returns table (id uuid, practice_name text, city text, pet jsonb, owner_name text, created_at timestamptz, expires_at timestamptz)
language sql
stable
security definer
set search_path = ''
as $$
  select i.id, a.name, a.city, i.pet - 'kg', i.owner_name, i.created_at, i.expires_at
  from public.practice_patient_invites i join public.practice_accounts a on a.id = i.practice_id
  where i.owner_email = private.my_confirmed_email() and i.status = 'pending' and i.expires_at > now()
    and a.status = 'active'
  order by i.created_at desc;
$$;

create or replace function public.owner_patient_invite_by_code(p_code text)
returns table (id uuid, practice_name text, city text, pet jsonb, owner_name text, created_at timestamptz, expires_at timestamptz)
language plpgsql
security definer
set search_path = ''
as $$
declare
  uid uuid := (select auth.uid());
  c text := upper(regexp_replace(coalesce(p_code, ''), '[^A-Za-z0-9]', '', 'g'));
begin
  if uid is null then raise exception 'forbidden' using errcode = '42501'; end if;
  if (select count(*) from public.patient_invite_attempts t where t.user_id = uid and t.created_at > now() - interval '1 hour') >= 10 then
    raise exception 'too_many_attempts' using errcode = '54000';
  end if;
  if c ~ '^PC[2-9A-HJ-NP-Z]{8}$' then
    c := 'PC-' || substr(c, 3, 4) || '-' || substr(c, 7, 4);
    return query
      select i.id, a.name, a.city, i.pet - 'kg', i.owner_name, i.created_at, i.expires_at
      from public.practice_patient_invites i join public.practice_accounts a on a.id = i.practice_id
      where i.code = c and i.status = 'pending' and i.expires_at > now() and a.status = 'active';
    if found then return; end if;
  end if;
  -- kein Treffer: Fehlversuch zählen (kein Fehler, damit der Zähler erhalten bleibt)
  insert into public.patient_invite_attempts (user_id) values (uid);
end;
$$;

create or replace function public.owner_answer_patient_invite(p_id uuid, p_accept boolean, p_consent boolean default false, p_code text default null)
returns uuid
language plpgsql
security definer
set search_path = ''
as $$
declare
  uid uuid := (select auth.uid());
  i public.practice_patient_invites%rowtype;
  c text := upper(regexp_replace(coalesce(p_code, ''), '[^A-Za-z0-9]', '', 'g'));
  new_pet uuid;
begin
  if uid is null then raise exception 'forbidden' using errcode = '42501'; end if;
  select * into i from public.practice_patient_invites x where x.id = p_id for update;
  if not found or i.status <> 'pending' or i.expires_at <= now()
     or not (i.owner_email = private.my_confirmed_email() or replace(i.code, '-', '') = c) then
    raise exception 'invite_not_found' using errcode = 'P0002';
  end if;
  if not coalesce(p_accept, false) then
    update public.practice_patient_invites set status = 'declined', answered_at = now() where id = p_id;
    return null;
  end if;
  if not coalesce(p_consent, false) then raise exception 'consent_required' using errcode = '22023'; end if;
  if not exists (select 1 from public.practice_accounts a where a.id = i.practice_id and a.status = 'active') then
    raise exception 'invite_not_found' using errcode = 'P0002';
  end if;
  insert into public.pets (owner_id, name, species, species_other, breed, sex, birth_date, chip_no, owner_phone)
  values (uid, i.pet->>'name', i.pet->>'species', i.pet->>'species_other', i.pet->>'breed', i.pet->>'sex',
          (i.pet->>'birth_date')::date, i.pet->>'chip_no', i.owner_phone)
  returning id into new_pet;
  if (i.pet->>'kg') is not null then
    insert into public.weights (pet_id, owner_id, kg, measured_on) values (new_pet, uid, (i.pet->>'kg')::numeric, (i.created_at at time zone 'Europe/Berlin')::date);
  end if;
  insert into public.pet_practice_access (pet_id, practice_id, source, granted_by) values (new_pet, i.practice_id, 'invite', uid);
  update public.practice_patient_invites
    set status = 'accepted', answered_at = now(), consented_at = now(), accepted_by = uid, pet_id = new_pet where id = p_id;
  insert into public.practice_audit (practice_id, actor, action, detail) values (i.practice_id, uid, 'patient_invite_accepted', i.pet->>'name');
  return new_pet;
end;
$$;

revoke all on function public.owner_patient_invites() from public, anon;
revoke all on function public.owner_patient_invite_by_code(text) from public, anon;
revoke all on function public.owner_answer_patient_invite(uuid, boolean, boolean, text) from public, anon;
grant execute on function public.owner_patient_invites() to authenticated;
grant execute on function public.owner_patient_invite_by_code(text) to authenticated;
grant execute on function public.owner_answer_patient_invite(uuid, boolean, boolean, text) to authenticated;
