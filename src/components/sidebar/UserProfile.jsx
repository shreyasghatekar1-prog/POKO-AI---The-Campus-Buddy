import { ChevronDown } from 'lucide-react';

function getInitials(name) {
  return name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();
}

export default function UserProfile({ user }) {
  return (
    <button
      type="button"
      className="flex items-center gap-3 px-4 py-4 border-t border-slate-900 w-full hover:bg-white/5 transition-colors"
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
      <ChevronDown className="w-4 h-4 text-slate-500 flex-shrink-0" />
    </button>
  );
}
