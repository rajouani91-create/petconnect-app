import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router';
import { useI18n } from '../i18n/I18nProvider';
import { LogoMark } from '../components/Icons';

type State = 'busy' | 'done' | 'invalid' | 'error';

const FN_URL = `${import.meta.env.VITE_SUPABASE_URL as string}/functions/v1/willkommen-mail`;

/** Öffentliche Seite für den Abmelde-Link aus der Willkommens-Mail (ohne Anmeldung). */
export function Unsubscribe() {
  const { t } = useI18n();
  const [params] = useSearchParams();
  const u = params.get('u') ?? '';
  const s = params.get('s') ?? '';
  const [state, setState] = useState<State>(u && s ? 'busy' : 'invalid');

  useEffect(() => {
    if (!u || !s) return;
    let alive = true;
    fetch(`${FN_URL}?u=${encodeURIComponent(u)}&s=${encodeURIComponent(s)}`, { method: 'POST' })
      .then((r) => alive && setState(r.ok ? 'done' : r.status === 400 ? 'invalid' : 'error'))
      .catch(() => alive && setState('error'));
    return () => {
      alive = false;
    };
  }, [u, s]);

  return (
    <div className="public-page">
      <header className="auth-top">
        <Link to="/login" className="brand">
          <LogoMark />
          <span>PetConnect24</span>
        </Link>
      </header>
      <main id="main" className="public-main">
        <article className="card stack" aria-live="polite">
          <h1>{t(state === 'done' ? 'uns_doneTitle' : 'uns_title')}</h1>
          <p>{t(state === 'busy' ? 'uns_busy' : state === 'done' ? 'uns_done' : state === 'invalid' ? 'uns_invalid' : 'uns_error')}</p>
          <p><Link to="/" className="link">{t('legalBackApp')}</Link></p>
        </article>
      </main>
    </div>
  );
}
