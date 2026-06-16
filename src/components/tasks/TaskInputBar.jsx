import { useState } from 'react';
import { Calendar, Flag, Plus } from 'lucide-react';

export default function TaskInputBar({ onAddTask }) {
  const [title, setTitle] = useState('');
  const [priority, setPriority] = useState('medium');
  const [dueDate, setDueDate] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    onAddTask?.({
      title: title.trim(),
      priority,
      dueDate: dueDate ? new Date(dueDate).toISOString() : null,
    });

    // Reset fields
    setTitle('');
    setPriority('medium');
    setDueDate('');
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-wrap items-center gap-2 bg-[#0d1222]/40 border border-slate-800/60 rounded-xl p-2 mb-6">
      <input
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Add a task..."
        className="flex-1 min-w-[200px] bg-transparent px-3 py-2 text-sm text-white placeholder:text-slate-500 outline-none"
      />
      
      {/* Due Date Picker */}
      <div className="flex items-center gap-1.5 bg-[#0d1222]/80 px-2 py-1.5 rounded-lg border border-slate-800/60 text-slate-400">
        <Calendar className="w-3.5 h-3.5 flex-shrink-0" />
        <input
          type="datetime-local"
          value={dueDate}
          onChange={(e) => setDueDate(e.target.value)}
          className="bg-transparent text-[11px] border-none outline-none focus:ring-0 text-slate-300 w-36 cursor-pointer [color-scheme:dark]"
        />
      </div>

      {/* Priority Dropdown */}
      <div className="flex items-center gap-1.5 bg-[#0d1222]/80 px-2.5 py-1.5 rounded-lg border border-slate-800/60 text-slate-400">
        <Flag className={`w-3.5 h-3.5 flex-shrink-0 ${priority === 'high' ? 'text-red-400' : priority === 'medium' ? 'text-amber-400' : 'text-emerald-400'}`} />
        <select
          value={priority}
          onChange={(e) => setPriority(e.target.value)}
          className="bg-transparent text-[11px] border-none outline-none focus:ring-0 text-slate-300 capitalize cursor-pointer pr-4"
        >
          <option value="low" className="bg-[#0b0f19] text-emerald-400">Low</option>
          <option value="medium" className="bg-[#0b0f19] text-amber-400">Medium</option>
          <option value="high" className="bg-[#0b0f19] text-red-400">High</option>
        </select>
      </div>

      <button
        type="submit"
        disabled={!title.trim()}
        className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#4f46e5] hover:bg-[#4338ca] disabled:bg-slate-800 disabled:text-slate-500 text-white text-xs font-semibold transition-colors flex-shrink-0 cursor-pointer ml-auto"
      >
        <Plus className="w-3.5 h-3.5" />
        Add Task
      </button>
    </form>
  );
}

