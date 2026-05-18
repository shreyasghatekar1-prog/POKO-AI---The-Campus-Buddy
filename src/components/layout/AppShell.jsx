import Navigation from '../sidebar/Navigation';
import UpgradePro from '../sidebar/UpgradePro';
import UserProfile from '../sidebar/UserProfile';
import SidebarLogo from './SidebarLogo';
import { getNavItems } from '../../constants/navItems';

const defaultUser = {
  name: 'Aryan Verma',
  major: 'Computer Science',
  avatarUrl: '',
};

export default function AppShell({
  children,
  activePage,
  onNavigate,
  currentUser = defaultUser,
}) {
  const navItems = getNavItems(activePage);

  return (
    <div className="flex h-screen w-full overflow-hidden bg-[#070913] text-white font-sans">
      <aside className="w-64 flex-shrink-0 flex flex-col bg-[#0c0f1d] border-r border-slate-900">
        <div className="px-5 py-5 border-b border-slate-900/60">
          <SidebarLogo />
        </div>
        <Navigation items={navItems} onNavigate={onNavigate} />
        <UpgradePro />
        <UserProfile user={currentUser} />
      </aside>
      <main className="flex-1 overflow-y-auto min-w-0">{children}</main>
    </div>
  );
}
