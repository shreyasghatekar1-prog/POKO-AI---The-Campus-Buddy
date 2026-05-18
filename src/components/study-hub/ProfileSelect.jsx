import { ChevronDown } from 'lucide-react';

export default function ProfileSelect({ label, value, accent }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-[11px] font-medium text-slate-500 uppercase tracking-wide">
        {label}
      </label>
      <button
        type="button"
        className="flex items-center justify-between gap-2 w-full px-3 py-2.5 rounded-xl bg-[#0c0f1d] border border-slate-800/60 text-sm text-white hover:border-indigo-500/30 transition-colors text-left"
      >
        <span className="flex items-center gap-2 min-w-0">
          {accent && (
            <span className="w-2 h-2 rounded-sm bg-blue-500 flex-shrink-0" />
          )}
          <span className="truncate">{value}</span>
        </span>
        <ChevronDown className="w-4 h-4 text-slate-500 flex-shrink-0" />
      </button>
    </div>
  );
}
