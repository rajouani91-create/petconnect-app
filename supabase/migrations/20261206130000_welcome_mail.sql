-- Willkommens-Mail am Tag nach der Registrierung (einmalig, nur Tierhalter).
-- Täglich um 10:07 (Berlin, Winterzeit) ruft pg_cron die Edge Function „willkommen-mail“ auf; geschützt mit demselben
-- internen Token wie „push-senden“ (private.push_config.cron_token). Die Funktion holt fällige Konten, schickt höchstens
-- eine Mail pro Konto mit den nächsten sinnvollen Schritten und vermerkt das. Abmeldung per Link in jeder Mail.

create table if not exists private.welcome_mails (
  user_id uuid primary key references auth.users (id) on delete cascade,
  sent_at timestamptz not null default now(),
  outcome text not null default 'sent' check (outcome in ('sent', 'skipped'))
);

create table if not exists private.mail_optout (
  user_id uuid primary key references auth.users (id) on delete cascade,
  created_at timestamptz not null default now()
);

create or replace function private.check_cron_token(p_token text)
 returns void
 language plpgsql
 stable security definer
 set search_path to ''
as $function$
begin
  if p_token is null or p_token <> (select cron_token from private.push_config where id = 1) then
    raise exception 'forbidden' using errcode = '42501';
  end if;
end;
$function$;

-- Fällige Konten: registriert ab Launch (5.12.2026), vor dem heutigen Tag (Berlin) und vor mindestens 12 Stunden,
-- höchstens 7 Tage her, E-Mail bestätigt,
-- noch keine Willkommens-Mail, nicht abgemeldet, kein Praxiskonto, nicht gesperrt.
create or replace function public.welcome_mail_due(p_token text)
 returns table(user_id uuid, email text, name text, lang text, pet_name text,
               has_pet boolean, has_vacc boolean, has_push boolean, has_practice boolean)
 language plpgsql
 stable security definer
 set search_path to ''
as $function$
begin
  perform private.check_cron_token(p_token);
  return query
  select u.id, u.email::text,
    coalesce(nullif(btrim(pr.display_name), ''), nullif(btrim(u.raw_user_meta_data->>'display_name'), ''), '')::text,
    coalesce(nullif(pr.language, ''), nullif(u.raw_user_meta_data->>'language', ''), 'de')::text,
    (select p.name from public.pets p where p.owner_id = u.id order by p.created_at limit 1)::text,
    exists (select 1 from public.pets p where p.owner_id = u.id),
    exists (select 1 from public.vaccinations v where v.owner_id = u.id),
    exists (select 1 from public.push_subscriptions s where s.user_id = u.id and s.failures < 10),
    exists (select 1 from public.pet_practice_access a join public.pets p on p.id = a.pet_id where p.owner_id = u.id)
      or exists (select 1 from public.practice_favorites f where f.user_id = u.id)
  from auth.users u
  left join public.profiles pr on pr.id = u.id
  where u.created_at >= timestamptz '2026-12-05 00:00+01'
    and u.created_at < (date_trunc('day', now() at time zone 'Europe/Berlin') at time zone 'Europe/Berlin')
    and u.created_at < now() - interval '12 hours'
    and u.created_at > now() - interval '7 days'
    and u.email is not null
    and u.email_confirmed_at is not null
    and u.deleted_at is null
    and (u.banned_until is null or u.banned_until < now())
    and not exists (select 1 from private.welcome_mails w where w.user_id = u.id)
    and not exists (select 1 from private.mail_optout o where o.user_id = u.id)
    and not exists (select 1 from public.practice_staff s where s.user_id = u.id)
    and not exists (select 1 from public.account_kinds k where k.user_id = u.id and k.kind = 'practice')
    and not exists (select 1 from public.account_status st where st.user_id = u.id and st.status <> 'active')
  order by u.created_at
  limit 200;
end;
$function$;

create or replace function public.welcome_mail_done(p_token text, p_sent uuid[], p_skipped uuid[])
 returns void
 language plpgsql
 security definer
 set search_path to ''
as $function$
begin
  perform private.check_cron_token(p_token);
  insert into private.welcome_mails (user_id, outcome)
  select x, 'sent' from unnest(coalesce(p_sent, '{}')) x on conflict do nothing;
  insert into private.welcome_mails (user_id, outcome)
  select x, 'skipped' from unnest(coalesce(p_skipped, '{}')) x on conflict do nothing;
end;
$function$;

-- Abmeldung über den signierten Link (Signatur prüft die Edge Function).
create or replace function public.mail_optout_set(p_token text, p_user uuid)
 returns void
 language plpgsql
 security definer
 set search_path to ''
as $function$
begin
  perform private.check_cron_token(p_token);
  insert into private.mail_optout (user_id)
  select p_user where exists (select 1 from auth.users u where u.id = p_user)
  on conflict do nothing;
end;
$function$;

revoke all on function private.check_cron_token(text) from public, anon, authenticated;
revoke all on function public.welcome_mail_due(text) from public, anon, authenticated;
revoke all on function public.welcome_mail_done(text, uuid[], uuid[]) from public, anon, authenticated;
revoke all on function public.mail_optout_set(text, uuid) from public, anon, authenticated;
grant execute on function public.welcome_mail_due(text) to service_role;
grant execute on function public.welcome_mail_done(text, uuid[], uuid[]) to service_role;
grant execute on function public.mail_optout_set(text, uuid) to service_role;

create or replace function private.welcome_tick()
 returns void
 language plpgsql
 security definer
 set search_path to ''
as $function$
declare c private.push_config%rowtype;
begin
  select * into c from private.push_config where id = 1;
  if c.function_url is null or c.cron_token is null then return; end if;
  perform net.http_post(url := replace(c.function_url, '/push-senden', '/willkommen-mail'), body := '{}'::jsonb,
    headers := jsonb_build_object('Content-Type', 'application/json', 'x-push-token', c.cron_token),
    timeout_milliseconds := 60000);
end;
$function$;
revoke all on function private.welcome_tick() from public, anon, authenticated;

select cron.schedule('willkommen-mail', '7 9 * * *', 'select private.welcome_tick()');
