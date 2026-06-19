import { Bell, HelpCircle } from 'lucide-react';

export default function SettingsHeader({ title, subtitle, notificationCount }) {
  return (
    <div className="page-header mb-6">
      <div className="min-w-0">
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">{title}</h1>
        <p className="text-sm text-slate-400 mt-1">{subtitle}</p>
      </div>
      <div className="page-header-actions">
        <button
          type="button"
          className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-slate-700/60 text-sm text-slate-300 hover:text-white hover:border-indigo-500/40 transition-colors w-full sm:w-auto"
        >
          <HelpCircle className="w-4 h-4" />
          Help & Support
        </button>
        <button
          type="button"
          className="relative w-10 h-10 rounded-xl bg-[#0d1222] border border-slate-800/60 flex items-center justify-center hover:border-indigo-500/30 transition-colors flex-shrink-0"
          aria-label="Notifications"
        >
          <Bell className="w-4 h-4 text-slate-400" />
          {notificationCount > 0 && (
            <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-red-500 text-[10px] font-bold flex items-center justify-center">
              {notificationCount}
            </span>
          )}
        </button>
      </div>
    </div>
  );
}
