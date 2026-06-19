import { Bot } from 'lucide-react';
import Navigation from '../sidebar/Navigation';
import UserProfile from '../sidebar/UserProfile';
import { getNavItems } from '../../constants/navItems';

const defaultUser = {
  name: 'Aryan Verma',
  firstName: 'Aryan',
  major: 'Computer Science',
  avatarUrl: '',
};

export default function MainSidebar({
  activePage,
  onNavigate,
  onNavClick,
  currentUser = defaultUser,
  className = 'bg-[#0c0f1d] border-r border-slate-900',
}) {
  const navItems = getNavItems(activePage);

  const handleNav = (page) => {
    onNavigate?.(page);
    onNavClick?.();
  };

  return (
    <div className={`flex flex-col h-full ${className}`}>
      <div className="flex items-center gap-3 px-5 py-5 border-b border-slate-900/60 flex-shrink-0">
        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#6366f1] to-[#5b21b6] flex items-center justify-center flex-shrink-0">
          <Bot className="w-5 h-5 text-white" />
        </div>
        <div className="min-w-0">
          <p className="text-white font-bold text-sm leading-tight">Poko AI</p>
          <p className="text-slate-500 text-[11px]">Your AI Study Companion</p>
        </div>
      </div>
      <Navigation items={navItems} onNavigate={handleNav} />
      <UserProfile user={currentUser} />
    </div>
  );
}
