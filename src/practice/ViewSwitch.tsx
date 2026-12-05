import { Link } from 'react-router';
import { useI18n } from '../i18n/I18nProvider';
import { usePractice } from './PracticeProvider';

const KEY = 'pc-view';

/** Zuletzt bewusst gewählte Ansicht in diesem Tab („owner“ | „practice“), sonst null. */
export function chosenView(): string | null {
  try {
    return sessionStorage.getItem(KEY);
  } catch {
    return null;
  }
}

function remember(v: 'owner' | 'practice') {
  try {
    sessionStorage.setItem(KEY, v);
  } catch {
    /* ohne Speicher gilt die Standardansicht */
  }
}

/** Umschalter oben: Halteransicht (zuerst) und Praxisansicht. Nur für Konten, die auch einer Praxis angehören. */
export function ViewSwitch({ current }: { current: 'owner' | 'practice' }) {
  const { t } = useI18n();
  const { me } = usePractice();
  if (!me || me.kind !== 'practice') return null;
  const practiceName = me.practice?.name ?? t('vwPractice');
  return (
    <nav className="view-switch" aria-label={t('vwLabel')}>
      <Link to="/" onClick={() => remember('owner')} className={`view-switch-item${current === 'owner' ? ' active' : ''}`} aria-current={current === 'owner' ? 'page' : undefined}>
        <span aria-hidden="true">🐾</span> {t('vwOwner')}
      </Link>
      <Link to="/praxis" onClick={() => remember('practice')} className={`view-switch-item${current === 'practice' ? ' active' : ''}`} aria-current={current === 'practice' ? 'page' : undefined}>
        <span aria-hidden="true">🏥</span> <span className="view-switch-name">{practiceName}</span>
      </Link>
    </nav>
  );
}
