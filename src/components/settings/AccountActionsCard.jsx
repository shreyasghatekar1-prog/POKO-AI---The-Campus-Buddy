import { LogOut, Trash2 } from 'lucide-react';

export default function AccountActionsCard() {
  return (
    <div className="bg-[#0d1222]/40 backdrop-blur-md border border-slate-800/60 rounded-2xl p-6">
      <h2 className="text-lg font-semibold text-white mb-4">Account Actions</h2>
      <div className="space-y-2">
        <button
          type="button"
          className="w-full flex items-start gap-3 p-4 rounded-xl hover:bg-red-500/5 transition-colors text-left group"
        >
          <LogOut className="w-5 h-5 text-slate-400 group-hover:text-red-400 flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-medium text-white group-hover:text-red-400 transition-colors">
              Log Out
            </p>
            <p className="text-xs text-slate-500 mt-0.5">
              Sign out from your account on this device.
            </p>
          </div>
        </button>
        <button
          type="button"
          className="w-full flex items-start gap-3 p-4 rounded-xl hover:bg-red-500/10 border border-transparent hover:border-red-500/20 transition-colors text-left group"
        >
          <Trash2 className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-medium text-red-400">Delete Account</p>
            <p className="text-xs text-slate-500 mt-0.5">
              Permanently delete your account and all data.
            </p>
          </div>
        </button>
      </div>
    </div>
  );
}
