import { describe, expect, it, vi } from 'vitest';
import { buildMail, handle, tipsFor, type Deps, type DueRow } from './handler';
import { LANGS, TEXTS } from './texts';

const UID = '11111111-2222-4333-8444-555555555555';
const row = (over: Partial<DueRow> = {}): DueRow => ({
  user_id: UID, email: 'a@b.de', name: 'Sarah', lang: 'de', pet_name: 'Mogli',
  has_pet: true, has_vacc: false, has_push: false, has_practice: false, ...over,
});

function setup(rows: DueRow[], over: Partial<Deps> = {}) {
  const deps: Deps = {
    token: vi.fn(async () => 'tok'),
    due: vi.fn(async () => rows),
    done: vi.fn(async () => {}),
    optout: vi.fn(async () => {}),
    sendMail: vi.fn(async () => {}),
    sign: vi.fn(async (u: string) => `sig-${u.slice(0, 4)}`),
    functionUrl: 'https://x.supabase.co/functions/v1/willkommen-mail',
    appUrl: 'https://petconnect24.com/app/',
    playUrl: 'https://play.google.com/store/apps/details?id=com.petconnect24.app',
    log: vi.fn(),
    ...over,
  };
  return deps;
}
const cron = (token = 'tok') => new Request('https://f/willkommen-mail', { method: 'POST', headers: { 'x-push-token': token } });

describe('tipsFor', () => {
  it('ohne Tier zuerst „Tier anlegen“, ohne Impfung „Impfungen“', () => {
    expect(tipsFor({ has_pet: false, has_vacc: false, has_push: false, has_practice: false })).toEqual(['pet', 'push', 'practice']);
    expect(tipsFor({ has_pet: true, has_vacc: false, has_push: true, has_practice: false })).toEqual(['vacc', 'practice']);
    expect(tipsFor({ has_pet: true, has_vacc: true, has_push: true, has_practice: true })).toEqual([]);
  });
});

describe('buildMail', () => {
  const urls = { app: 'https://petconnect24.com/app/', play: 'https://play', unsubscribe: 'https://petconnect24.com/app/abmelden?u=1&s=2', oneClick: 'https://f?u=1&s=2' };
  it('enthält Name, Tier, Links und Abmeldung; maskiert Eingaben', () => {
    const m = buildMail(row({ name: 'Sa<b>rah', pet_name: 'Mo"gli' }), 'de', ['vacc', 'push'], urls);
    expect(m.subject).toBe('Willkommen bei PetConnect24 – Ihre nächsten Schritte');
    expect(m.html).toContain('Hallo Sa b rah,');
    expect(m.html).toContain('Mo&quot;gli ist jetzt bei PetConnect24');
    expect(m.html).toContain('https://petconnect24.com/app/tier"');
    expect(m.html).toContain('https://petconnect24.com/app/mehr/benachrichtigungen');
    expect(m.html).not.toContain('app/praxen');
    expect(m.html).toContain('abmelden?u=1&amp;s=2');
    expect(m.text).toContain('Impfungen eintragen: https://petconnect24.com/app/tier');
    expect(m.oneClickUrl).toBe(urls.oneClick);
  });
  it('ohne Namen und ohne Tier: neutrale Anrede, RTL für Arabisch', () => {
    const m = buildMail(row({ name: '', has_pet: false, pet_name: null }), 'ar', ['pet'], urls);
    expect(m.html).toContain('dir="rtl"');
    expect(m.html).toContain(TEXTS.ar.helloNoName);
    expect(m.html).toContain(TEXTS.ar.introNoPet);
  });
  it('alle Sprachen haben alle Texte', () => {
    for (const l of LANGS) {
      const t = TEXTS[l];
      for (const k of ['pet', 'vacc', 'push', 'practice'] as const) expect(t.tips[k].title && t.tips[k].body && t.tips[k].link).toBeTruthy();
      expect(t.introPet).toContain('{pet}');
      expect(t.hello).toContain('{name}');
    }
  });
});

describe('handle', () => {
  it('Cron ohne gültiges Token: 403, nichts verschickt', async () => {
    const deps = setup([row()]);
    expect((await handle(cron('falsch'), deps)).status).toBe(403);
    expect(deps.sendMail).not.toHaveBeenCalled();
  });

  it('verschickt nur, wenn Schritte fehlen, und vermerkt beides', async () => {
    const full = row({ user_id: '22222222-2222-4333-8444-555555555555', has_vacc: true, has_push: true, has_practice: true });
    const deps = setup([row(), full]);
    const res = await handle(cron(), deps);
    expect(await res.json()).toEqual({ sent: 1, skipped: 1, failed: 0 });
    expect(deps.done).toHaveBeenCalledWith('tok', [UID], [full.user_id]);
    const mail = (deps.sendMail as ReturnType<typeof vi.fn>).mock.calls[0]![1];
    expect(mail.html).toContain(`abmelden?u=${UID}&amp;s=sig-1111`);
    expect(mail.oneClickUrl).toBe(`https://x.supabase.co/functions/v1/willkommen-mail?u=${UID}&s=sig-1111`);
  });

  it('Versandfehler wird nicht vermerkt (nächster Lauf versucht es erneut)', async () => {
    const deps = setup([row()], { sendMail: vi.fn(async () => { throw new Error('x'); }) });
    expect(await (await handle(cron(), deps)).json()).toEqual({ sent: 0, skipped: 0, failed: 1 });
    expect(deps.done).not.toHaveBeenCalled();
  });

  it('Abmeldung nur mit gültiger Signatur', async () => {
    const deps = setup([]);
    const bad = await handle(new Request(`https://f/w?u=${UID}&s=falsch`, { method: 'POST' }), deps);
    expect(bad.status).toBe(400);
    expect(deps.optout).not.toHaveBeenCalled();
    const ok = await handle(new Request(`https://f/w?u=${UID}&s=sig-1111`, { method: 'POST' }), deps);
    expect(ok.status).toBe(200);
    expect(deps.optout).toHaveBeenCalledWith('tok', UID);
    expect((await handle(new Request(`https://f/w?u=${UID}&s=sig-1111`), deps)).status).toBe(405);
    expect((await handle(new Request('https://f/w?u=kein&s=x', { method: 'POST' }), deps)).status).toBe(400);
  });
});
