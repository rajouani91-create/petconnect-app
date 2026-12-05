import { Link, Navigate, Outlet, useLocation } from 'react-router';
import { useI18n } from '../i18n/I18nProvider';
import { usePets } from '../pets/PetsProvider';
import { AnnouncementBanner } from './AnnouncementBanner';
import { AssistantFab } from './AssistantFab';
import { BottomNav } from './BottomNav';
import { IconEmergency, LogoMark } from './Icons';
import { Loading } from './Loading';
import { NotificationBell } from './NotificationBell';
import { usePractice } from '../practice/PracticeProvider';
import { ViewSwitch, chosenView } from '../practice/ViewSwitch';
import { StaffInviteBanner } from '../practice/StaffInviteBanner';

/** Rahmen des geschützten Bereichs: Kopfzeile mit Notfall-Button, Inhalt, Navigation. */
export function AppShell() {
  const { t } = useI18n();
  const { loaded, error, pets } = usePets();
  const { pathname } = useLocation();
  const { me } = usePractice();

  const needsFirstPet = loaded && !error && pets.length === 0;
  // Einladungen und der Support-Bereich müssen auch ohne eigenes Tier erreichbar sein (Rolle prüft die Seite selbst).
  const exempt = pathname === '/tier/neu' || pathname === '/mehr' || pathname === '/mehr/benachrichtigungen' || pathname === '/mitteilungen' || pathname === '/notfall' || pathname === '/admin' || pathname.startsWith('/einladung/');
  // Praxismitglied ohne eigene Tiere: nach dem Anmelden direkt in die Praxis, außer die Halteransicht wurde bewusst gewählt.
  if (needsFirstPet && !exempt && me?.kind === 'practice' && chosenView() !== 'owner') {
    return <Navigate to="/praxis" replace />;
  }
  if (needsFirstPet && !exempt) {
    return <Navigate to="/tier/neu" replace />;
  }

  return (
    <div className="shell">
      <AnnouncementBanner />
      <a className="skip-link" href="#main">
        {t('skipToContent')}
      </a>
      <header className="topbar">
        <Link to="/" className="brand">
          <LogoMark />
          <span>PetConnect24</span>
        </Link>
        <NotificationBell to="/mitteilungen" />
        <Link to="/notfall" className="btn btn-emergency" aria-label={t('emergencyOpen')}>
          <IconEmergency size={20} />
          <span>{t('nav_notfall')}</span>
        </Link>
      </header>
      <BottomNav />
      <AssistantFab />
      <main id="main" className={`main${pathname === '/admin' ? ' main-wide' : ''}`} tabIndex={-1}>
        <ViewSwitch current="owner" />
        <StaffInviteBanner />
        {!loaded ? (
          <Loading />
        ) : error ? (
          <p className="notice notice-crit" role="alert">
            {t('errGeneric')}
          </p>
        ) : (
          <Outlet />
        )}
      </main>
    </div>
  );
}
