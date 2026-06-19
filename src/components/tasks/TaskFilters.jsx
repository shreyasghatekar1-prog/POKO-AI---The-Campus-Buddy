import { SlidersHorizontal } from 'lucide-react';

export default function TaskFilters({
  activeFilter,
  onFilterChange,
  categoryCounts,
  total,
  sortBy,
  onSortChange,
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
        <div className="relative">
          <select
            value={sortBy}
            onChange={(e) => onSortChange?.(e.target.value)}
            className="appearance-none flex items-center gap-2 px-3 py-2 pr-8 rounded-xl bg-[#0d1222] border border-slate-800/60 text-xs text-slate-400 hover:text-white transition-colors outline-none cursor-pointer"
          >
            <option value="priority" className="bg-[#0b0f19]">Sort by: Priority</option>
            <option value="due_date" className="bg-[#0b0f19]">Sort by: Due Date</option>
            <option value="status" className="bg-[#0b0f19]">Sort by: Status</option>
            <option value="newest" className="bg-[#0b0f19]">Sort by: Newest First</option>
            <option value="oldest" className="bg-[#0b0f19]">Sort by: Oldest First</option>
          </select>
          <div className="pointer-events-none absolute inset-y-0 right-2 flex items-center text-slate-500">
            <svg className="fill-current h-3 w-3" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
              <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" />
            </svg>
          </div>
        </div>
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
