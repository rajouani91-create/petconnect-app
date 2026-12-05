import { useState } from 'react';
import { useNavigate } from 'react-router';
import { useI18n } from '../i18n/I18nProvider';
import { STAFF_ROLE_LABEL, acceptPracticeInvite, errorCode, practiceErrorKey } from '../lib/practiceAccount';
import { usePractice } from './PracticeProvider';

const KEY = 'pc-staff-invite-later';

function laterChosen(): boolean {
  try {
    return sessionStorage.getItem(KEY) === '1';
  } catch {
    return false;
  }
}

/** Hinweis in der Halteransicht: Eine Praxis hat dieses (bestehende) Konto ins Team eingeladen. Annehmen oder später. */
export function StaffInviteBanner() {
  const { t } = useI18n();
  const { me, refresh } = usePractice();
  const navigate = useNavigate();
  const [hidden, setHidden] = useState(laterChosen);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const inv = me?.invite;
  if (!me || me.practice || !inv || hidden) return null;

  if (inv.expired) {
    return (
      <div className="notice notice-warn staff-invite" role="status">
        <p>{t('sib_expired', { practice: inv.practice_name })}</p>
      </div>
    );
  }

  async function accept() {
    setBusy(true);
    setError(null);
    try {
      await acceptPracticeInvite();
      try {
        sessionStorage.setItem('pc-view', 'practice');
      } catch {
        /* ohne Speicher gilt die Standardansicht */
      }
      await refresh();
      navigate('/praxis');
    } catch (e) {
      setError(t(practiceErrorKey(errorCode(e))));
      setBusy(false);
    }
  }

  function later() {
    try {
      sessionStorage.setItem(KEY, '1');
    } catch {
      /* nur für diesen Moment ausblenden */
    }
    setHidden(true);
  }

  return (
    <section className="notice notice-info staff-invite" aria-labelledby="sib-title">
      <p id="sib-title"><strong>🏥 {t('sib_text', { practice: inv.practice_name, role: t(STAFF_ROLE_LABEL[inv.role]) })}</strong></p>
      <p className="muted">{t('sib_hint')}</p>
      {error && <p className="error" role="alert">{error}</p>}
      <div className="row-actions">
        <button type="button" className="btn btn-primary" disabled={busy} onClick={() => void accept()}>{t('sib_accept')}</button>
        <button type="button" className="btn btn-ghost" disabled={busy} onClick={later}>{t('sib_later')}</button>
      </div>
    </section>
  );
}
