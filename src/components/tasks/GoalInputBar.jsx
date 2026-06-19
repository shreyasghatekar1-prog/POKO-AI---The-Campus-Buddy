import { useState } from 'react';
import { Calendar, Plus, Target, CheckCircle2 } from 'lucide-react';

export default function GoalInputBar({ onAddGoal }) {
  const [title, setTitle] = useState('');
  const [targetValue, setTargetValue] = useState('');
  const [currentValue, setCurrentValue] = useState('');
  const [deadline, setDeadline] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) {
      alert('Goal title is required');
      return;
    }
    const target = parseInt(targetValue, 10);
    if (isNaN(target) || target <= 0) {
      alert('Target value must be greater than 0');
      return;
    }

    const current = currentValue.trim() ? parseInt(currentValue, 10) : 0;
    if (isNaN(current) || current < 0) {
      alert('Current progress must be 0 or greater');
      return;
    }

    let parsedDeadline = null;
    if (deadline) {
      const d = new Date(deadline);
      if (isNaN(d.getTime())) {
        alert('Invalid deadline date');
        return;
      }
      parsedDeadline = d.toISOString();
    }

    onAddGoal?.({
      title: title.trim(),
      target_value: target,
      current_value: current,
      deadline: parsedDeadline,
      status: 'in_progress',
    });

    // Reset fields
    setTitle('');
    setTargetValue('');
    setCurrentValue('');
    setDeadline('');
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-wrap items-center gap-2 bg-[#0d1222]/40 border border-slate-800/60 rounded-xl p-2 mb-6">
      <input
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Add a goal..."
        className="flex-1 min-w-[200px] bg-transparent px-3 py-2 text-sm text-white placeholder:text-slate-500 outline-none"
      />

      {/* Target Value Input */}
      <div className="flex items-center gap-1.5 bg-[#0d1222]/80 px-2 py-1.5 rounded-lg border border-slate-800/60 text-slate-400">
        <Target className="w-3.5 h-3.5 flex-shrink-0 text-indigo-400" />
        <input
          type="number"
          value={targetValue}
          onChange={(e) => setTargetValue(e.target.value)}
          placeholder="Target"
          className="bg-transparent text-[11px] border-none outline-none focus:ring-0 text-slate-300 w-16 placeholder:text-slate-500"
        />
      </div>

      {/* Current Progress Input */}
      <div className="flex items-center gap-1.5 bg-[#0d1222]/80 px-2 py-1.5 rounded-lg border border-slate-800/60 text-slate-400">
        <CheckCircle2 className="w-3.5 h-3.5 flex-shrink-0 text-emerald-400" />
        <input
          type="number"
          value={currentValue}
          onChange={(e) => setCurrentValue(e.target.value)}
          placeholder="Progress"
          className="bg-transparent text-[11px] border-none outline-none focus:ring-0 text-slate-300 w-16 placeholder:text-slate-500"
        />
      </div>

      {/* Deadline Picker */}
      <div className="flex items-center gap-1.5 bg-[#0d1222]/80 px-2 py-1.5 rounded-lg border border-slate-800/60 text-slate-400">
        <Calendar className="w-3.5 h-3.5 flex-shrink-0" />
        <input
          type="datetime-local"
          value={deadline}
          onChange={(e) => setDeadline(e.target.value)}
          className="bg-transparent text-[11px] border-none outline-none focus:ring-0 text-slate-300 w-36 cursor-pointer [color-scheme:dark]"
        />
      </div>

      <button
        type="submit"
        disabled={!title.trim() || !targetValue}
        className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#4f46e5] hover:bg-[#4338ca] disabled:bg-slate-800 disabled:text-slate-500 text-white text-xs font-semibold transition-colors flex-shrink-0 cursor-pointer ml-auto"
      >
        <Plus className="w-3.5 h-3.5" />
        Add Goal
      </button>
    </form>
  );
}
