/* Logik des Send-Email-Hooks von Supabase Auth: Signatur prüfen, Sprache aus dem Konto lesen, Mail bauen, über den Versanddienst senden.
   Netzwerk und Signaturprüfung kommen von außen (deps), damit alles ohne Server testbar ist. */
import { buildMail, cleanName, pickLang, type Mail } from './build.ts';
import { KINDS, type MailKind } from './mailTexts.ts';

export interface HookPayload {
  user: { email?: string; user_metadata?: { language?: unknown; display_name?: unknown; practice_name?: unknown } | null };
  email_data: { token_hash?: string; redirect_to?: string; email_action_type?: string };
}
export interface Deps {
  verify(body: string, headers: Record<string, string>): HookPayload;
  /** Versand; wirft SendError (retryable = vorübergehender Fehler) oder einen Netzwerkfehler. */
  send(to: string, mail: Mail): Promise<void>;
  supabaseUrl: string;
  /** Warten zwischen Versuchen (Tests ersetzen das). */
  sleep?(ms: number): Promise<void>;
  log?(entry: Record<string, unknown>): void;
}

/** Fehler des Versanddienstes. retryable: vorübergehend (5xx, 429), sonst endgültig (z. B. falscher Schlüssel). */
export class SendError extends Error {
  constructor(public readonly status: number, public readonly retryable: boolean) {
    super(`send_failed_${status}`);
  }
}

/** Wartezeiten vor dem 2. und 3. Versuch. Zusammen deutlich unter dem Zeitlimit des Auth-Hooks (5 s). */
export const RETRY_DELAYS_MS = [400, 1200];
const defaultSleep = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));
export interface HookResult { status: number; body: unknown }

const fail = (status: number, message: string): HookResult => ({ status, body: { error: { http_code: status, message } } });

export function verifyUrl(base: string, tokenHash: string, kind: MailKind, redirectTo?: string): string {
  const u = `${base.replace(/\/+$/, '')}/auth/v1/verify?token=${encodeURIComponent(tokenHash)}&type=${kind}`;
  return redirectTo ? `${u}&redirect_to=${encodeURIComponent(redirectTo)}` : u;
}

export async function handleHook(body: string, headers: Record<string, string>, deps: Deps): Promise<HookResult> {
  let payload: HookPayload;
  try {
    payload = deps.verify(body, headers);
  } catch {
    return fail(401, 'Signatur ungültig');
  }
  const kind = payload.email_data?.email_action_type as MailKind | undefined;
  if (!kind || !KINDS.includes(kind)) return fail(400, `Mailart nicht unterstützt: ${String(kind)}`);
  const to = payload.user?.email;
  const hash = payload.email_data?.token_hash;
  if (!to || !hash) return fail(400, 'Empfänger oder Token fehlt');
  const meta = payload.user.user_metadata ?? {};
  const mail = buildMail({
    lang: pickLang(meta.language),
    kind,
    link: verifyUrl(deps.supabaseUrl, hash, kind, payload.email_data.redirect_to),
    name: cleanName(meta.display_name),
    practice: cleanName(meta.practice_name),
  });
  // Kurze Störungen beim Versanddienst (z. B. Brevo 503) nicht als Fehler an die Registrierung weitergeben: bis zu 3 Versuche.
  for (let attempt = 0; ; attempt++) {
    try {
      await deps.send(to, mail);
      if (attempt > 0) deps.log?.({ event: 'auth-mail', kind, retried: attempt, ok: true });
      return { status: 200, body: {} };
    } catch (e) {
      const retryable = !(e instanceof SendError) || e.retryable; // Netzwerkfehler: erneut versuchen
      if (!retryable || attempt >= RETRY_DELAYS_MS.length) {
        deps.log?.({ event: 'auth-mail', kind, attempts: attempt + 1, ok: false, status: e instanceof SendError ? e.status : 'network' });
        return fail(502, 'Mailversand fehlgeschlagen');
      }
      await (deps.sleep ?? defaultSleep)(RETRY_DELAYS_MS[attempt]!);
    }
  }
}
