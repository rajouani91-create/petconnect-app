/* Edge Function „willkommen-mail“: einmalige Mail am Tag nach der Registrierung mit den nächsten sinnvollen Schritten.
   Aufruf täglich durch pg_cron (private.welcome_tick, Header x-push-token wie bei „push-senden“) und für die Abmeldung.
   Secrets: SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY (stellt Supabase bereit), BREVO_API_KEY, MAIL_FROM, MAIL_FROM_NAME
   (wie bei patient-invite), APP_ORIGIN (optional, Standard https://petconnect24.com).
   Die Abmelde-Signatur ist ein HMAC über die Nutzer-ID, Schlüssel abgeleitet vom Service-Role-Key (kein weiteres Secret). */
import { createClient } from 'npm:@supabase/supabase-js@2.118.0';
import { handle, type Deps, type DueRow } from './handler.ts';

const SUPABASE_URL = Deno.env.get('SUPABASE_URL')!;
const SERVICE_KEY = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
const BREVO_KEY = (Deno.env.get('BREVO_API_KEY') ?? '').trim();
const FROM = Deno.env.get('MAIL_FROM') ?? 'hello@petconnect24.com';
const FROM_NAME = Deno.env.get('MAIL_FROM_NAME') ?? 'PetConnect24';
const APP_ORIGIN = (Deno.env.get('APP_ORIGIN') ?? 'https://petconnect24.com').replace(/\/+$/, '');
const db = createClient(SUPABASE_URL, SERVICE_KEY, { auth: { persistSession: false, autoRefreshToken: false } });

let hmacKey: CryptoKey | null = null;
async function key(): Promise<CryptoKey> {
  if (hmacKey) return hmacKey;
  const raw = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(`willkommen-mail/abmelden:${SERVICE_KEY}`));
  hmacKey = await crypto.subtle.importKey('raw', raw, { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  return hmacKey;
}

let cronToken: string | null = null;

const deps: Deps = {
  functionUrl: `${SUPABASE_URL}/functions/v1/willkommen-mail`,
  appUrl: `${APP_ORIGIN}/app/`,
  playUrl: 'https://play.google.com/store/apps/details?id=com.petconnect24.app',
  log: (entry) => console.log(JSON.stringify(entry)),
  async token() {
    if (cronToken) return cronToken;
    const { data, error } = await db.rpc('push_token');
    if (error || !data) throw new Error('token_unavailable');
    cronToken = data as string;
    return cronToken;
  },
  async due(token) {
    const { data, error } = await db.rpc('welcome_mail_due', { p_token: token });
    if (error) throw new Error('due_failed');
    return (data ?? []) as DueRow[];
  },
  async done(token, sent, skipped) {
    const { error } = await db.rpc('welcome_mail_done', { p_token: token, p_sent: sent, p_skipped: skipped });
    if (error) throw new Error('done_failed');
  },
  async optout(token, userId) {
    const { error } = await db.rpc('mail_optout_set', { p_token: token, p_user: userId });
    if (error) throw new Error('optout_failed');
  },
  async sign(userId) {
    const sig = new Uint8Array(await crypto.subtle.sign('HMAC', await key(), new TextEncoder().encode(userId.toLowerCase())));
    return btoa(String.fromCharCode(...sig.slice(0, 18))).replace(/\+/g, '-').replace(/\//g, '_');
  },
  async sendMail(to, mail) {
    const r = await fetch('https://api.brevo.com/v3/smtp/email', {
      method: 'POST',
      headers: { 'api-key': BREVO_KEY, 'content-type': 'application/json', accept: 'application/json' },
      body: JSON.stringify({
        sender: { name: FROM_NAME, email: FROM }, to: [{ email: to }], subject: mail.subject, htmlContent: mail.html, textContent: mail.text,
        headers: { 'List-Unsubscribe': `<${mail.oneClickUrl}>`, 'List-Unsubscribe-Post': 'List-Unsubscribe=One-Click' },
        tags: ['willkommen'],
      }),
    });
    if (!r.ok) {
      console.error('brevo', r.status, (await r.text().catch(() => '')).slice(0, 300));
      throw new Error('brevo');
    }
  },
};

Deno.serve((req) => handle(req, deps));
