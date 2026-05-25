import { SlidersHorizontal } from 'lucide-react';

export default function TaskFilters({
  activeFilter,
  onFilterChange,
  categoryCounts,
  total,
}) {
  const filters = [
    { id: 'all', label: 'All', count: total },
    { id: 'study', label: 'Study', count: categoryCounts.study },
    { id: 'personal', label: 'Personal', count: categoryCounts.personal },
    { id: 'other', label: 'Other', count: categoryCounts.other },
  ];

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
      <div className="flex items-center gap-1 border-b border-slate-800/60">
        {filters.map((f) => (
          <button
            key={f.id}
            type="button"
            onClick={() => onFilterChange(f.id)}
            className={`px-4 py-2.5 text-sm font-medium transition-colors relative ${
              activeFilter === f.id ? 'text-white' : 'text-slate-500 hover:text-slate-300'
            }`}
          >
            {f.label} ({f.count})
            {activeFilter === f.id && (
              <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#6366f1] rounded-full" />
            )}
          </button>
        ))}
      </div>
      <div className="flex items-center gap-2">
        <button
          type="button"
          className="flex items-center gap-2 px-3 py-2 rounded-xl bg-[#0d1222] border border-slate-800/60 text-xs text-slate-400 hover:text-white transition-colors"
        >
          Sort by: Priority
        </button>
        <button
          type="button"
          className="p-2 rounded-xl bg-[#0d1222] border border-slate-800/60 text-slate-400 hover:text-white transition-colors"
          aria-label="Filter options"
        >
          <SlidersHorizontal className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
