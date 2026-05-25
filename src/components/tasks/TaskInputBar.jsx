import { Calendar, Flag, Plus } from 'lucide-react';

export default function TaskInputBar() {
  return (
    <div className="flex items-center gap-2 bg-[#0d1222]/40 border border-slate-800/60 rounded-xl p-2 mb-4">
      <input
        type="text"
        placeholder="Add a task..."
        className="flex-1 bg-transparent px-3 py-2.5 text-sm text-white placeholder:text-slate-500 outline-none min-w-0"
      />
      <button
        type="button"
        className="p-2.5 rounded-lg text-slate-500 hover:text-white hover:bg-white/5 transition-colors"
        aria-label="Set date"
      >
        <Calendar className="w-4 h-4" />
      </button>
      <button
        type="button"
        className="p-2.5 rounded-lg text-slate-500 hover:text-white hover:bg-white/5 transition-colors"
        aria-label="Set priority"
      >
        <Flag className="w-4 h-4" />
      </button>
      <button
        type="button"
        className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#4f46e5] hover:bg-[#4338ca] text-white text-sm font-medium transition-colors flex-shrink-0"
      >
        <Plus className="w-4 h-4" />
        Add Task
      </button>
    </div>
  );
}
