import { useState } from 'react';
import { Target, CheckCircle2, Edit2, Trash2, Check, X, Calendar } from 'lucide-react';

export default function GoalRow({ goal, onUpdate, onDelete }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(goal.title);
  const [editTargetValue, setEditTargetValue] = useState(goal.target_value);
  const [editCurrentValue, setEditCurrentValue] = useState(goal.current_value);
  const [editDeadline, setEditDeadline] = useState(goal.deadline ? goal.deadline.substring(0, 16) : '');

  const handleSave = () => {
    if (!editTitle.trim()) {
      alert('Goal title is required');
      return;
    }
    const target = parseInt(editTargetValue, 10);
    if (isNaN(target) || target <= 0) {
      alert('Target value must be greater than 0');
      return;
    }
    const current = parseInt(editCurrentValue, 10);
    if (isNaN(current) || current < 0) {
      alert('Current progress must be 0 or greater');
      return;
    }

    let parsedDeadline = null;
    if (editDeadline) {
      const d = new Date(editDeadline);
      if (isNaN(d.getTime())) {
        alert('Invalid deadline date');
        return;
      }
      parsedDeadline = d.toISOString();
    }

    onUpdate?.(goal.id, {
      title: editTitle.trim(),
      target_value: target,
      current_value: current,
      deadline: parsedDeadline,
      status: current >= target ? 'completed' : 'in_progress',
    });
    setIsEditing(false);
  };

  const handleQuickComplete = () => {
    onUpdate?.(goal.id, {
      ...goal,
      current_value: goal.target_value,
      status: 'completed',
    });
  };

  const isCompleted = goal.status === 'completed' || goal.current_value >= goal.target_value;
  const completionPercent = Math.min(100, Math.round((goal.current_value / goal.target_value) * 100));

  // Compute days remaining
  let daysRemaining = '';
  if (goal.deadline) {
    const remainingTime = new Date(goal.deadline) - new Date();
    const days = Math.ceil(remainingTime / (1000 * 60 * 60 * 24));
    if (days < 0) {
      daysRemaining = 'Overdue';
    } else if (days === 0) {
      daysRemaining = 'Due today';
    } else {
      daysRemaining = `${days} days left`;
    }
  }

  if (isEditing) {
    return (
      <div className="bg-[#0d1222]/40 border border-indigo-500/30 rounded-xl p-4 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-3 flex-1 min-w-0">
          <input
            type="text"
            value={editTitle}
            onChange={(e) => setEditTitle(e.target.value)}
            className="bg-[#0b0f19] border border-slate-800 rounded-lg px-3 py-1.5 text-sm text-white focus:outline-none focus:border-indigo-500/50 flex-1 min-w-[200px]"
            placeholder="Goal Title"
          />

          {/* Target Value Input */}
          <div className="flex items-center gap-1.5 bg-[#0d1222]/80 px-2 py-1.5 rounded-lg border border-slate-800/60 text-slate-400">
            <Target className="w-3.5 h-3.5 flex-shrink-0 text-indigo-400" />
            <input
              type="number"
              value={editTargetValue}
              onChange={(e) => setEditTargetValue(e.target.value)}
              placeholder="Target"
              className="bg-transparent text-[11px] border-none outline-none focus:ring-0 text-slate-300 w-16"
            />
          </div>

          {/* Current Progress Input */}
          <div className="flex items-center gap-1.5 bg-[#0d1222]/80 px-2 py-1.5 rounded-lg border border-slate-800/60 text-slate-400">
            <CheckCircle2 className="w-3.5 h-3.5 flex-shrink-0 text-emerald-400" />
            <input
              type="number"
              value={editCurrentValue}
              onChange={(e) => setEditCurrentValue(e.target.value)}
              placeholder="Current"
              className="bg-transparent text-[11px] border-none outline-none focus:ring-0 text-slate-300 w-16"
            />
          </div>

          {/* Deadline Picker */}
          <div className="flex items-center gap-1.5 bg-[#0d1222]/80 px-2 py-1.5 rounded-lg border border-slate-800/60 text-slate-400">
            <Calendar className="w-3.5 h-3.5 flex-shrink-0" />
            <input
              type="datetime-local"
              value={editDeadline}
              onChange={(e) => setEditDeadline(e.target.value)}
              className="bg-transparent text-[11px] border-none outline-none focus:ring-0 text-slate-300 w-36 cursor-pointer [color-scheme:dark]"
            />
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleSave}
            className="p-1.5 rounded-lg bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 transition-colors cursor-pointer"
            aria-label="Save goal edits"
          >
            <Check className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => {
              setIsEditing(false);
              setEditTitle(goal.title);
              setEditTargetValue(goal.target_value);
              setEditCurrentValue(goal.current_value);
              setEditDeadline(goal.deadline ? goal.deadline.substring(0, 16) : '');
            }}
            className="p-1.5 rounded-lg bg-red-500/10 hover:bg-red-500/20 text-red-400 transition-colors cursor-pointer"
            aria-label="Cancel goal edits"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#0d1222]/20 border border-slate-900 rounded-xl p-4 flex flex-col gap-3 hover:border-slate-800 transition-all group">
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-center gap-3 min-w-0 flex-1">
          <button
            type="button"
            onClick={handleQuickComplete}
            disabled={isCompleted}
            className="flex-shrink-0"
            aria-label="Mark goal completed"
          >
            {isCompleted ? (
              <CheckCircle2 className="w-5 h-5 text-emerald-400" />
            ) : (
              <Target className="w-5 h-5 text-slate-600 hover:text-indigo-400 transition-colors" />
            )}
          </button>
          <div className="min-w-0 flex-1">
            <p className={`text-sm font-medium ${isCompleted ? 'text-slate-500 line-through' : 'text-white'}`}>
              {goal.title}
            </p>
            {daysRemaining && (
              <span className={`text-[10px] ${daysRemaining === 'Overdue' ? 'text-red-400' : 'text-slate-500'}`}>
                {daysRemaining}
              </span>
            )}
          </div>
        </div>

        <div className="flex items-center gap-2 flex-shrink-0">
          <button
            type="button"
            onClick={() => setIsEditing(true)}
            className="p-1.5 rounded-lg text-slate-500 hover:text-indigo-400 hover:bg-indigo-500/10 transition-colors cursor-pointer"
            aria-label="Edit goal"
          >
            <Edit2 className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => onDelete?.(goal.id)}
            className="p-1.5 rounded-lg text-slate-500 hover:text-red-400 hover:bg-red-500/10 transition-colors cursor-pointer"
            aria-label="Delete goal"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Progress Section */}
      <div className="space-y-1.5">
        <div className="flex items-center justify-between text-xs text-slate-400">
          <span>Progress: <strong className="text-white">{goal.current_value}</strong> / {goal.target_value}</span>
          <span className="font-semibold text-white">{completionPercent}%</span>
        </div>
        <div className="w-full h-2 rounded-full bg-slate-800 overflow-hidden">
          <div
            className={`h-full rounded-full transition-all duration-500 ${
              isCompleted ? 'bg-emerald-500' : 'bg-indigo-500'
            }`}
            style={{ width: `${completionPercent}%` }}
          />
        </div>
      </div>
    </div>
  );
}
