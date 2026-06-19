import { useState } from 'react';
import { ChevronDown, Pencil, Plus, Search } from 'lucide-react';
import Navigation from '../sidebar/Navigation';
import SidebarLogo from '../layout/SidebarLogo';
import ConversationList from './ConversationList';
import { getNavItems } from '../../constants/navItems';

function getInitials(name) {
  return name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();
}

function ChatUserProfile({ user, notificationCount }) {
  return (
    <button
      type="button"
      className="flex items-center gap-3 w-full pt-3 border-t border-slate-900/60 hover:bg-white/5 transition-colors rounded-xl px-1"
    >
      {user.avatarUrl ? (
        <img
          src={user.avatarUrl}
          alt={user.name}
          className="w-9 h-9 rounded-full object-cover flex-shrink-0"
        />
      ) : (
        <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#6366f1] to-[#5b21b6] flex items-center justify-center text-xs font-semibold text-white flex-shrink-0">
          {getInitials(user.name)}
        </div>
      )}
      <div className="flex-1 min-w-0 text-left">
        <p className="text-sm font-medium text-white truncate">{user.name}</p>
        <p className="text-xs text-slate-500 truncate">{user.major}</p>
      </div>
      <div className="flex items-center gap-1 flex-shrink-0">
        {notificationCount > 0 && (
          <span className="w-5 h-5 rounded-full bg-red-500 text-[10px] font-bold flex items-center justify-center">
            {notificationCount}
          </span>
        )}
        <ChevronDown className="w-4 h-4 text-slate-500" />
      </div>
    </button>
  );
}

export default function ChatSidebar({
  currentUser,
  recentConversations,
  activeConversationId,
  notificationCount,
  onNavigate,
  onSelectConversation,
  onNewChat,
  onSearch,
  onNavClick,
}) {
  const navItems = getNavItems('Chat with AI');
  const [search, setSearch] = useState('');

  const handleSearchChange = (value) => {
    setSearch(value);
    onSearch?.(value);
  };

  return (
    <aside className="w-full h-full flex flex-col bg-[#0c1022] border-r border-slate-900/60 overflow-hidden">
      <div className="p-4 pb-2 border-b border-slate-900/60 flex-shrink-0">
        <SidebarLogo />
      </div>

      <div className="px-3 py-2 flex-shrink-0">
        <Navigation
          items={navItems}
          onNavigate={(page) => {
            onNavigate?.(page);
            onNavClick?.();
          }}
          compact
        />
      </div>

      <div className="px-4 py-2 flex-shrink-0 space-y-3">
        <button
          type="button"
          onClick={onNewChat}
          className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-[#4f46e5] hover:bg-[#4338ca] text-white text-sm font-medium transition-colors"
        >
          <Plus className="w-4 h-4" />
          New Chat
        </button>

        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 pointer-events-none" />
          <input
            type="text"
            placeholder="Search conversations..."
            value={search}
            onChange={(e) => handleSearchChange(e.target.value)}
            className="w-full bg-[#0d1222] border border-slate-800/60 rounded-xl pl-9 pr-10 py-2.5 text-sm text-white placeholder:text-slate-500 outline-none focus:border-indigo-500/50"
          />
          <button
            type="button"
            onClick={onNewChat}
            className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 text-slate-500 hover:text-white transition-colors"
            aria-label="New chat"
          >
            <Pencil className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      <div className="flex-1 min-h-0 px-2 overflow-hidden flex flex-col">
        <ConversationList
          recentConversations={recentConversations}
          activeConversationId={activeConversationId}
          onSelect={onSelectConversation}
        />
      </div>

      <div className="px-4 pb-4 flex-shrink-0">
        <ChatUserProfile user={currentUser} notificationCount={notificationCount} />
      </div>
    </aside>
  );
}
