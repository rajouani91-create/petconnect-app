/* Logik der Edge Function „willkommen-mail“. Reine Funktionen + Ablauf mit austauschbaren Abhängigkeiten (testbar ohne Server).
   POST mit x-push-token (pg_cron, täglich): fällige Konten holen, Mail mit den fehlenden nächsten Schritten schicken, vermerken.
   POST mit ?u=<user>&s=<signatur>: Abmeldung (von der Seite /app/abmelden oder One-Click per List-Unsubscribe). */

import { TEXTS, pickLang, type Lang, type TipKey } from './texts.ts';

export interface DueRow {
  user_id: string; email: string; name: string; lang: string; pet_name: string | null;
  has_pet: boolean; has_vacc: boolean; has_push: boolean; has_practice: boolean;
}
export interface Mail { subject: string; html: string; text: string; oneClickUrl: string }

export interface Deps {
  token(): Promise<string>;
  due(token: string): Promise<DueRow[]>;
  done(token: string, sent: string[], skipped: string[]): Promise<void>;
  optout(token: string, userId: string): Promise<void>;
  sendMail(to: string, mail: Mail): Promise<void>;
  sign(userId: string): Promise<string>;
  functionUrl: string;
  appUrl: string;
  playUrl: string;
  log(entry: Record<string, unknown>): void;
}

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const SITE = 'https://www.petconnect24.com';
const BRAND = '#1f6b52';
const PATHS: Record<TipKey, string> = { pet: 'tier/neu', vacc: 'tier', push: 'mehr/benachrichtigungen', practice: 'praxen' };

/** Welche Schritte fehlen noch? Höchstens drei, in sinnvoller Reihenfolge. */
export function tipsFor(r: Pick<DueRow, 'has_pet' | 'has_vacc' | 'has_push' | 'has_practice'>): TipKey[] {
  const out: TipKey[] = [];
  if (!r.has_pet) out.push('pet');
  else if (!r.has_vacc) out.push('vacc');
  if (!r.has_push) out.push('push');
  if (!r.has_practice) out.push('practice');
  return out.slice(0, 3);
}

export function esc(s: string): string {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}
/** Eingaben von Nutzern (Name, Tiername): nur Text, kurz */
export function clean(value: unknown, max = 60): string {
  if (typeof value !== 'string') return '';
  // eslint-disable-next-line no-control-regex
  return value.replace(/[\u0000-\u001f\u007f<>]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, max);
}

export function buildMail(row: DueRow, lang: Lang, tips: TipKey[], urls: { app: string; play: string; unsubscribe: string; oneClick: string }): Mail {
  const t = TEXTS[lang];
  const name = clean(row.name, 40);
  const pet = clean(row.pet_name);
  const hello = name ? t.hello.replace('{name}', name) : t.helloNoName;
  const intro = row.has_pet && pet ? t.introPet.replace('{pet}', pet) : t.introNoPet;
  const dir = t.rtl ? 'rtl' : 'ltr';
  const align = t.rtl ? 'right' : 'left';
  const font = "-apple-system,'Segoe UI',Roboto,Helvetica,Arial,'Noto Sans',sans-serif";
  const link = (k: TipKey) => `${urls.app}${PATHS[k]}`;
  const tipHtml = tips.map((k, i) => {
    const tip = t.tips[k];
    return `<tr><td style="padding:0 0 14px;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f4f1ea;border-radius:12px;"><tr><td style="padding:16px 18px;text-align:${align};direction:${dir};">
<p style="margin:0 0 4px;font-size:16px;font-weight:700;color:#1a2420;">${i + 1}. ${esc(tip.title)}</p>
<p style="margin:0 0 10px;font-size:15px;line-height:1.5;color:#3b4a43;">${esc(tip.body)}</p>
<a href="${esc(link(k))}" style="display:inline-block;background:${BRAND};color:#ffffff;text-decoration:none;font-weight:700;font-size:15px;padding:10px 18px;border-radius:10px;">${esc(tip.link)}</a>
</td></tr></table></td></tr>`;
  }).join('\n');
  const html = `<!doctype html>
<html lang="${lang}" dir="${dir}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(t.subject)}</title></head>
<body style="margin:0;padding:24px 12px;background:#f4f1ea;font-family:${font};color:#1a2420;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr><td align="center">
<table role="presentation" width="520" cellpadding="0" cellspacing="0" style="max-width:520px;width:100%;background:#ffffff;border-radius:16px;">
<tr><td style="padding:28px 32px 8px;">
<table role="presentation" cellpadding="0" cellspacing="0" dir="ltr"><tr>
<td style="padding-right:12px;"><img src="${SITE}/icons/icon-192.png" width="44" height="44" alt="" style="display:block;border-radius:10px;"></td>
<td style="font-size:22px;font-weight:700;color:${BRAND};">PetConnect24</td></tr></table></td></tr>
<tr><td style="padding:16px 32px 4px;text-align:${align};direction:${dir};">
<h1 style="margin:0 0 16px;font-size:24px;line-height:1.3;color:#1a2420;">${esc(t.heading)}</h1>
<p style="margin:0 0 12px;font-size:16px;line-height:1.55;">${esc(hello)}</p>
<p style="margin:0 0 18px;font-size:16px;line-height:1.55;">${esc(intro)}</p></td></tr>
<tr><td style="padding:0 32px 6px;"><table role="presentation" width="100%" cellpadding="0" cellspacing="0">
${tipHtml}
</table></td></tr>
<tr><td style="padding:4px 32px 20px;text-align:${align};direction:${dir};">
<p style="margin:0;font-size:14px;line-height:1.5;color:#3b4a43;">${esc(t.play)} <a href="${esc(urls.play)}" style="color:${BRAND};font-weight:700;">${esc(t.playLink)}</a></p></td></tr>
<tr><td style="padding:16px 32px 28px;text-align:${align};direction:${dir};border-top:1px solid #e6e2d8;">
<p style="margin:0 0 6px;font-size:12px;line-height:1.5;color:#7a877f;">${esc(t.unsub)} <a href="${esc(urls.unsubscribe)}" style="color:#7a877f;">${esc(t.unsubLink)}</a></p>
<p style="margin:0;font-size:12px;line-height:1.5;color:#7a877f;">${esc(t.auto)}<br>PetConnect24 · <a href="${SITE}" style="color:#7a877f;">www.petconnect24.com</a></p></td></tr>
</table></td></tr></table></body></html>`;
  const text = [hello, '', intro, '',
    ...tips.flatMap((k, i) => [`${i + 1}. ${t.tips[k].title}`, t.tips[k].body, `${t.tips[k].link}: ${link(k)}`, '']),
    `${t.play} ${urls.play}`, '', `${t.unsub} ${t.unsubLink}: ${urls.unsubscribe}`, '', t.auto, 'PetConnect24 · www.petconnect24.com', ''].join('\n');
  return { subject: t.subject, html, text, oneClickUrl: urls.oneClick };
}

/** Zeitkonstanter Vergleich */
function same(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let d = 0;
  for (let i = 0; i < a.length; i++) d |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return d === 0;
}

export async function handle(req: Request, deps: Deps): Promise<Response> {
  const url = new URL(req.url);
  const u = url.searchParams.get('u');

  // Abmeldung (Link in der Mail oder One-Click aus dem Mailprogramm)
  if (u !== null) {
    const cors = { 'access-control-allow-origin': '*', 'access-control-allow-methods': 'POST, OPTIONS', 'access-control-allow-headers': 'content-type, apikey, authorization, x-client-info' };
    const json = (status: number, body: Record<string, unknown>) =>
      new Response(JSON.stringify(body), { status, headers: { ...cors, 'content-type': 'application/json', 'cache-control': 'no-store' } });
    if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: cors });
    if (req.method !== 'POST') return json(405, { error: 'method_not_allowed' });
    const s = url.searchParams.get('s') ?? '';
    if (!UUID.test(u) || !same(s, await deps.sign(u))) return json(400, { error: 'invalid_link' });
    try {
      await deps.optout(await deps.token(), u);
    } catch {
      return json(503, { error: 'unavailable' });
    }
    deps.log({ event: 'willkommen-mail', action: 'optout' });
    return json(200, { ok: true });
  }

  if (req.method !== 'POST') return new Response('method', { status: 405 });
  let token: string;
  try {
    token = await deps.token();
  } catch {
    return new Response('unavailable', { status: 503 });
  }
  if (!same(req.headers.get('x-push-token') ?? '', token)) return new Response('forbidden', { status: 403 });

  const rows = await deps.due(token);
  const sent: string[] = [], skipped: string[] = [];
  let failed = 0;
  for (const row of rows) {
    const tips = tipsFor(row);
    if (tips.length === 0) { skipped.push(row.user_id); continue; }
    const lang = pickLang(row.lang);
    const q = `u=${row.user_id}&s=${await deps.sign(row.user_id)}`;
    const urls = { app: deps.appUrl, play: deps.playUrl, unsubscribe: `${deps.appUrl}abmelden?${q}`, oneClick: `${deps.functionUrl}?${q}` };
    try {
      await deps.sendMail(row.email, buildMail(row, lang, tips, urls));
      sent.push(row.user_id);
    } catch {
      failed++; // nicht vermerken: nächster Lauf versucht es erneut (bis 7 Tage nach Registrierung)
    }
  }
  if (sent.length || skipped.length) await deps.done(token, sent, skipped);
  deps.log({ event: 'willkommen-mail', due: rows.length, sent: sent.length, skipped: skipped.length, failed });
  return new Response(JSON.stringify({ sent: sent.length, skipped: skipped.length, failed }), { status: 200, headers: { 'content-type': 'application/json' } });
}
