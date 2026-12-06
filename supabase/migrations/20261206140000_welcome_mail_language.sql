-- Willkommens-Mail: Konten ohne gewählte Sprache bekommen die Mail auf Englisch,
-- außer die E-Mail-Adresse endet auf .de, .at, .ch oder .li (DACH) – dann Deutsch.
-- Gewählte Sprache (Profil, sonst Registrierung) hat weiterhin Vorrang.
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
    coalesce(nullif(pr.language, ''), nullif(u.raw_user_meta_data->>'language', ''),
             case when lower(u.email) ~ '\.(de|at|ch|li)$' then 'de' else 'en' end)::text,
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
