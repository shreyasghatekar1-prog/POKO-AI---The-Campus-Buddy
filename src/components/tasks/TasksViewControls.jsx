import { ChevronLeft, ChevronRight } from 'lucide-react';

export default function TasksViewControls({
  primaryTab,
  onPrimaryTabChange,
  planTab,
  onPlanTabChange,
  activeDate,
  onPrev,
  onNext,
}) {
  return (
    <div className="space-y-4 mb-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          {['Tasks', 'Goals'].map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => onPrimaryTabChange(tab)}
              className={`px-5 py-2 rounded-xl text-sm font-medium transition-colors ${
                primaryTab === tab
                  ? 'bg-[#4f46e5] text-white'
                  : 'bg-[#0d1222] text-slate-400 border border-slate-800/60 hover:text-white'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-3 px-4 py-2.5 rounded-xl bg-[#0d1222]/60 border border-slate-800/60">
          <span className="w-2 h-2 rounded-full bg-emerald-500 flex-shrink-0" />
          <div>
            <p className="text-xs font-medium text-white">Connected to Dashboard</p>
            <p className="text-[10px] text-slate-500">
              Today&apos;s Plan is synced with your dashboard.
            </p>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          {['Daily Plan', 'Monthly Plan'].map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => onPlanTabChange(tab)}
              className={`px-4 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                planTab === tab
                  ? 'bg-[#6366f1]/25 text-[#a855f7] border border-indigo-500/30'
                  : 'text-slate-500 hover:text-slate-300'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2 text-sm text-white">
          <button
            type="button"
            onClick={onPrev}
            className="p-1.5 rounded-lg hover:bg-white/5 text-slate-400 hover:text-white transition-colors animate-none"
            aria-label="Previous step"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <span className="font-medium px-2">{activeDate}</span>
          <button
            type="button"
            onClick={onNext}
            className="p-1.5 rounded-lg hover:bg-white/5 text-slate-400 hover:text-white transition-colors animate-none"
            aria-label="Next step"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
