-- Mitarbeitende mit bestehendem PetConnect24-Konto einladen.
-- Bisher lehnte practice_create_invite Adressen mit bestätigtem Konto ab ('account_exists'), weil ein Beitritt
-- das Konto zur reinen Praxis gemacht hätte. Seit „owner_and_practice“ behält ein Konto beim Beitritt seine Tiere,
-- daher darf auch ein bestehendes Konto eingeladen werden. Die Person nimmt die Einladung nach der Anmeldung in der App an
-- (practice_accept_invite, unverändert). Abgelehnt wird nur noch ein Konto, das schon zu einer Praxis gehört.

create or replace function public.practice_create_invite(p_email text, p_name text, p_role text)
 returns table(invite_id uuid, email text, name text, role text, practice_name text)
 language plpgsql
 security definer
 set search_path to ''
as $function$
declare
  pid uuid := private.my_practice_id();
  e text := lower(btrim(coalesce(p_email, '')));
  n text := btrim(coalesce(p_name, ''));
  new_id uuid;
  pname text;
begin
  if pid is null or private.my_practice_role() <> 'lead' then
    raise exception 'forbidden' using errcode = '42501';
  end if;
  if exists (select 1 from public.practice_accounts s where s.id = pid and s.status = 'suspended') then
    raise exception 'practice_suspended' using errcode = '42501';
  end if;
  if p_role not in ('lead', 'vet', 'team') then
    raise exception 'invalid_role' using errcode = '22023';
  end if;
  if e !~ '^[^\s@]+@[^\s@]+\.[^\s@]+$' or char_length(e) > 200 then
    raise exception 'email_invalid' using errcode = '22023';
  end if;
  if char_length(n) < 1 or char_length(n) > 80 then
    raise exception 'name_invalid' using errcode = '22023';
  end if;
  if exists (
    select 1 from auth.users u join public.practice_staff s on s.user_id = u.id
    where lower(u.email) = e
  ) then
    raise exception 'member_elsewhere' using errcode = '23505';
  end if;
  if exists (select 1 from public.practice_staff_invites i where i.email = e and i.accepted_at is null and i.revoked_at is null) then
    raise exception 'invite_exists' using errcode = '23505';
  end if;
  insert into public.practice_staff_invites (practice_id, email, name, role, invited_by)
  values (pid, e, n, p_role, (select auth.uid()))
  returning id into new_id;
  insert into public.practice_audit (practice_id, actor, action, detail) values (pid, (select auth.uid()), 'invited', e || ' (' || p_role || ')');
  select a.name into pname from public.practice_accounts a where a.id = pid;
  return query select new_id, e, n, p_role, pname;
end;
$function$;
