-- Zahlungserinnerung: Die Praxis erinnert die Halter:in an eine offene Rechnung (Push + Eintrag im Benachrichtigungszentrum).
-- Die Rechnung selbst bleibt unverändert (Schutz-Trigger); Erinnerungen stehen in einer eigenen Tabelle.
-- Abwärtsverträglich: neue Tabelle, neue Funktion; practice_invoices() bekommt zwei Spalten dazu,
-- practice_invoice()/owner_invoice() liefern zusätzlich „reminders“, due_messages() eine weitere Art.

-- ---------- Tabelle ----------

create table public.practice_invoice_reminders (
  id uuid primary key default gen_random_uuid(),
  invoice_id uuid not null references public.practice_invoices(id) on delete cascade,
  practice_id uuid not null references public.practice_accounts(id) on delete cascade,
  sent_at timestamptz not null default now(),
  pay_by date not null,
  note text check (char_length(note) <= 300),
  sent_by_name text,
  recipients integer not null default 0
);
create index practice_invoice_reminders_invoice_idx on public.practice_invoice_reminders (invoice_id, sent_at desc);
create index practice_invoice_reminders_sent_idx on public.practice_invoice_reminders (sent_at);
alter table public.practice_invoice_reminders enable row level security;
revoke all on public.practice_invoice_reminders from anon, authenticated;

-- Wer bekommt Rechnungs-Pushes: Rechnungsempfänger:in und Haupthalter:innen des Tiers (wie bei der Rechnung selbst)
create or replace function private.invoice_recipients(i public.practice_invoices)
returns table (user_id uuid)
language sql
stable
security definer
set search_path = ''
as $$
  select i.owner_id where i.owner_id is not null
  union
  select m.user_id from public.pet_members m where i.pet_id is not null and m.pet_id = i.pet_id and m.role = 'owner';
$$;
revoke all on function private.invoice_recipients(public.practice_invoices) from public, anon, authenticated;

create or replace function private.invoice_reminders_json(p_id uuid, p_names boolean)
returns jsonb
language sql
stable
security definer
set search_path = ''
as $$
  select coalesce(jsonb_agg(jsonb_build_object('id', r.id, 'sent_at', r.sent_at, 'pay_by', r.pay_by, 'note', r.note)
                            || case when p_names then jsonb_build_object('sent_by_name', r.sent_by_name, 'recipients', r.recipients) else '{}'::jsonb end
                            order by r.sent_at desc), '[]'::jsonb)
  from public.practice_invoice_reminders r where r.invoice_id = p_id;
$$;
revoke all on function private.invoice_reminders_json(uuid, boolean) from public, anon, authenticated;

-- ---------- Erinnerung senden ----------
-- Nur offene Rechnungen; höchstens eine Erinnerung je Rechnung in 20 Stunden; neue Zahlungsfrist 1–60 Tage ab heute.
-- Ohne PetConnect-Konto der Empfänger:in: Fehler no_recipient (Praxis druckt die Rechnung aus).
create or replace function public.practice_invoice_remind(p_id uuid, p_pay_by date, p_note text default null)
returns jsonb
language plpgsql
volatile
security definer
set search_path = ''
as $$
declare
  pid uuid := private.active_practice_id();
  inv public.practice_invoices%rowtype;
  today date := private.berlin_today();
  n text := nullif(btrim(coalesce(p_note, '')), '');
  cnt integer;
  rid uuid;
begin
  select * into inv from public.practice_invoices x where x.id = p_id and x.practice_id = pid for update;
  if not found then raise exception 'entry_not_found' using errcode = 'P0002'; end if;
  if inv.kind <> 'invoice' or inv.status <> 'open' then raise exception 'status_invalid' using errcode = '22023'; end if;
  if p_pay_by is null or p_pay_by <= today or p_pay_by > today + 60 then raise exception 'date_invalid' using errcode = '22023'; end if;
  if n is not null and char_length(n) > 300 then raise exception 'note_too_long' using errcode = '22023'; end if;
  if exists (select 1 from public.practice_invoice_reminders r where r.invoice_id = p_id and r.sent_at > now() - interval '20 hours') then
    raise exception 'reminder_too_soon' using errcode = '22023';
  end if;
  select count(*)::integer into cnt from private.invoice_recipients(inv);
  if cnt = 0 then raise exception 'no_recipient' using errcode = '22023'; end if;
  insert into public.practice_invoice_reminders (invoice_id, practice_id, pay_by, note, sent_by_name, recipients)
  values (p_id, pid, p_pay_by, n, private.staff_name(pid), cnt)
  returning id into rid;
  return jsonb_build_object('id', rid, 'recipients', cnt,
    'count', (select count(*) from public.practice_invoice_reminders r where r.invoice_id = p_id));
end;
$$;

-- ---------- Liste und Detail ----------

drop function if exists public.practice_invoices();
create or replace function public.practice_invoices()
returns table (id uuid, kind text, status text, number text, pet_id uuid, pet_label text, recipient_name text, treatment_date date,
               invoice_date date, due_date date, paid_on date, pay_method text, gross numeric, currency text, first_item text,
               item_count integer, cancels_number text, cancelled_by_number text, has_owner boolean, created_at timestamptz, appointment_id uuid,
               reminder_count integer, last_reminded_at timestamptz, reachable boolean)
language plpgsql
stable
security definer
set search_path = ''
as $$
declare
  pid uuid := private.active_practice_id();
begin
  return query
    select i.id, i.kind, i.status, i.number, i.pet_id, i.pet_label, i.recipient_name, i.treatment_date, i.invoice_date, i.due_date,
           i.paid_on, i.pay_method, i.gross, i.currency,
           (select it.name from public.practice_invoice_items it where it.invoice_id = i.id order by it.pos limit 1),
           (select count(*)::integer from public.practice_invoice_items it where it.invoice_id = i.id),
           (select c.number from public.practice_invoices c where c.id = i.cancels_id),
           (select c.number from public.practice_invoices c where c.id = i.cancelled_by_id),
           i.owner_id is not null, i.created_at, i.appointment_id,
           (select count(*)::integer from public.practice_invoice_reminders r where r.invoice_id = i.id),
           (select max(r.sent_at) from public.practice_invoice_reminders r where r.invoice_id = i.id),
           exists (select 1 from private.invoice_recipients(i))
    from public.practice_invoices i
    where i.practice_id = pid
    order by (i.status = 'draft') desc, coalesce(i.invoice_date, i.treatment_date) desc, i.created_at desc
    limit 1000;
end;
$$;

create or replace function public.practice_invoice(p_id uuid)
returns jsonb
language plpgsql
stable
security definer
set search_path = ''
as $$
declare
  pid uuid := private.active_practice_id();
  i public.practice_invoices%rowtype;
begin
  select * into i from public.practice_invoices x where x.id = p_id and x.practice_id = pid;
  if not found then raise exception 'entry_not_found' using errcode = 'P0002'; end if;
  return private.invoice_json(p_id)
    || jsonb_build_object('reminders', private.invoice_reminders_json(p_id, true),
                          'reachable', exists (select 1 from private.invoice_recipients(i)));
end;
$$;

create or replace function public.owner_invoice(p_id uuid)
returns jsonb
language plpgsql
stable
security definer
set search_path = ''
as $$
declare
  i public.practice_invoices%rowtype;
begin
  select * into i from public.practice_invoices x where x.id = p_id;
  if not found or not private.can_see_invoice(i) then raise exception 'entry_not_found' using errcode = 'P0002'; end if;
  return (private.invoice_json(p_id) - 'created_by_name' - 'paid_by_name')
    || jsonb_build_object('reminders', private.invoice_reminders_json(p_id, false));
end;
$$;

-- ---------- Push an die Halter:in ----------
-- wie 20261125100000_inquiry_offers.sql, plus Zahlungserinnerungen (Art „invoice“, event „reminder“, due_on = neue Frist)

create or replace function private.due_messages(p_now timestamptz)
returns table (user_id uuid, kind text, ref_id uuid, slot timestamptz, pet_name text, title text, info jsonb, url text)
language plpgsql
stable
security definer
set search_path = ''
as $$
begin
  return query
  select pm.user_id, 'inquiry'::text, q.id, q.created_at, q.pet_label, pa.name, jsonb_build_object('event', 'message'), '/mehr/anfragen'::text
  from public.practice_inquiries q
  join public.practice_accounts pa on pa.id = q.practice_id
  join public.pet_members pm on pm.pet_id = q.pet_id and pm.role in ('owner', 'carer')
  left join public.notification_prefs np on np.user_id = pm.user_id
  where q.origin = 'practice' and coalesce(np.practice, true) and q.created_at > p_now - interval '10 minutes' and q.created_at <= p_now
  union all
  select ps.user_id, 'inquiry'::text, q.id, q.owner_replied_at, q.pet_label, q.owner_label, jsonb_build_object('event', 'owner_reply'), '/praxis/anfragen'::text
  from public.practice_inquiries q
  join public.practice_staff ps on ps.practice_id = q.practice_id
  where q.origin = 'practice' and q.owner_replied_at is not null
    and q.owner_replied_at > p_now - interval '10 minutes' and q.owner_replied_at <= p_now
  union all
  select ps.user_id, 'inquiry'::text, q.id, e.at, q.pet_label, q.owner_label, jsonb_build_object('event', e.event), '/praxis/anfragen'::text
  from public.practice_inquiries q
  cross join lateral (values ('offer_declined', q.offer_declined_at), ('wish', q.owner_wish_at)) e(event, at)
  join public.practice_staff ps on ps.practice_id = q.practice_id
  where q.origin = 'owner' and e.at is not null and e.at > p_now - interval '10 minutes' and e.at <= p_now
  union all
  -- Zahlungserinnerung: nur solange die Rechnung noch offen ist (inzwischen bezahlt → keine Meldung mehr)
  select u.user_id, 'invoice'::text, i.id, r.sent_at, i.pet_label, coalesce(i.issuer->>'name', pa.name),
         jsonb_build_object('event', 'reminder', 'number', i.number, 'gross', i.gross, 'currency', i.currency, 'due_on', r.pay_by),
         '/mehr/rechnungen'::text
  from public.practice_invoice_reminders r
  join public.practice_invoices i on i.id = r.invoice_id
  join public.practice_accounts pa on pa.id = i.practice_id
  cross join lateral private.invoice_recipients(i) u
  left join public.notification_prefs np on np.user_id = u.user_id
  where i.status = 'open' and coalesce(np.practice, true)
    and r.sent_at > p_now - interval '10 minutes' and r.sent_at <= p_now;
end;
$$;
revoke all on function private.due_messages(timestamptz) from public, anon, authenticated;

-- ---------- Rechte ----------

revoke all on function public.practice_invoice_remind(uuid, date, text) from public, anon;
revoke all on function public.practice_invoices() from public, anon;
revoke all on function public.practice_invoice(uuid) from public, anon;
revoke all on function public.owner_invoice(uuid) from public, anon;
grant execute on function public.practice_invoice_remind(uuid, date, text) to authenticated;
grant execute on function public.practice_invoices() to authenticated;
grant execute on function public.practice_invoice(uuid) to authenticated;
grant execute on function public.owner_invoice(uuid) to authenticated;
