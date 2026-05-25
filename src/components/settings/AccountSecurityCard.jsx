import { ChevronRight, KeyRound } from 'lucide-react';
import ToggleSwitch from './ToggleSwitch';

export default function AccountSecurityCard({ security, onTwoFactorChange }) {
  return (
    <div className="bg-[#0d1222]/40 backdrop-blur-md border border-slate-800/60 rounded-2xl p-6">
      <h2 className="text-lg font-semibold text-white mb-4">Account & Security</h2>
      <div className="divide-y divide-slate-800/60">
        <button
          type="button"
          className="w-full flex items-center justify-between gap-3 py-4 text-left hover:bg-white/5 -mx-2 px-2 rounded-lg transition-colors group"
        >
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-slate-800/60 flex items-center justify-center">
              <KeyRound className="w-4 h-4 text-slate-400 group-hover:text-white" />
            </div>
            <span className="text-sm font-medium text-white">Change Password</span>
          </div>
          <ChevronRight className="w-4 h-4 text-slate-500" />
        </button>

        <ToggleSwitch
          label="Two-Factor Authentication"
          description="Add an extra layer of security to your account"
          enabled={security.twoFactorAuth}
          onChange={onTwoFactorChange}
        />

        <button
          type="button"
          className="w-full flex items-center justify-between gap-3 py-4 text-left hover:bg-white/5 -mx-2 px-2 rounded-lg transition-colors"
        >
          <span className="text-sm font-medium text-white">Active Sessions</span>
          <div className="flex items-center gap-2">
            <span className="text-xs text-slate-400">
              {security.activeSessionsCount} Active
            </span>
            <ChevronRight className="w-4 h-4 text-slate-500" />
          </div>
        </button>
      </div>
    </div>
  );
}
