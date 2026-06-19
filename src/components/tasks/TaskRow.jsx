import { useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  Circle,
  Dumbbell,
  LayoutList,
  Trash2,
  Edit2,
  Check,
  X,
  Calendar,
} from 'lucide-react';
import { PRIORITY_STYLES } from './taskUtils';

const categoryIcons = {
  study: { Icon: BookOpen, bg: 'bg-indigo-500/20', text: 'text-indigo-400' },
  personal: { Icon: Dumbbell, bg: 'bg-pink-500/20', text: 'text-pink-400' },
  other: { Icon: LayoutList, bg: 'bg-blue-500/20', text: 'text-blue-400' },
};

export default function TaskRow({ task, onToggle, onDelete, onUpdate }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(task.title);
  const [editPriority, setEditPriority] = useState(task.priority);
  const [editCategory, setEditCategory] = useState(task.category);
  const [editDueDate, setEditDueDate] = useState(task.due_date ? task.due_date.substring(0, 16) : '');

  const handleSave = () => {
    if (!editTitle.trim()) {
      alert('Task title is required');
      return;
    }

    let parsedDate = null;
    if (editDueDate) {
      const d = new Date(editDueDate);
      if (isNaN(d.getTime())) {
        alert('Invalid due date');
        return;
      }
      parsedDate = d.toISOString();
    }

    onUpdate?.(task.id, {
      title: editTitle.trim(),
      priority: editPriority,
      category: editCategory,
      due_date: parsedDate,
    });
    setIsEditing(false);
  };

  if (isEditing) {
    return (
      <div className="bg-[#0d1222]/40 border border-indigo-500/30 rounded-xl p-4 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-3 flex-1 min-w-0">
          <input
            type="text"
            value={editTitle}
            onChange={(e) => setEditTitle(e.target.value)}
            className="bg-[#0b0f19] border border-slate-800 rounded-lg px-3 py-1.5 text-sm text-white focus:outline-none focus:border-indigo-500/50 flex-1 min-w-[200px]"
            placeholder="Task Title"
          />
          
          {/* Category Dropdown */}
          <div className="flex items-center gap-1.5 bg-[#0d1222]/80 px-2 py-1.5 rounded-lg border border-slate-800/60 text-slate-400">
            <select
              value={editCategory}
              onChange={(e) => setEditCategory(e.target.value)}
              className="bg-transparent text-[11px] border-none outline-none focus:ring-0 text-slate-300 capitalize cursor-pointer pr-4"
            >
              <option value="study" className="bg-[#0b0f19] text-indigo-400">Study</option>
              <option value="personal" className="bg-[#0b0f19] text-pink-400">Personal</option>
              <option value="other" className="bg-[#0b0f19] text-blue-400">Other</option>
            </select>
          </div>

          {/* Priority Dropdown */}
          <div className="flex items-center gap-1.5 bg-[#0d1222]/80 px-2 py-1.5 rounded-lg border border-slate-800/60 text-slate-400">
            <select
              value={editPriority}
              onChange={(e) => setEditPriority(e.target.value)}
              className="bg-transparent text-[11px] border-none outline-none focus:ring-0 text-slate-300 capitalize cursor-pointer pr-4"
            >
              <option value="low" className="bg-[#0b0f19] text-emerald-400">Low</option>
              <option value="medium" className="bg-[#0b0f19] text-amber-400">Medium</option>
              <option value="high" className="bg-[#0b0f19] text-red-400">High</option>
            </select>
          </div>

          {/* Due Date Picker */}
          <div className="flex items-center gap-1.5 bg-[#0d1222]/80 px-2 py-1.5 rounded-lg border border-slate-800/60 text-slate-400">
            <Calendar className="w-3.5 h-3.5 flex-shrink-0" />
            <input
              type="datetime-local"
              value={editDueDate}
              onChange={(e) => setEditDueDate(e.target.value)}
              className="bg-transparent text-[11px] border-none outline-none focus:ring-0 text-slate-300 w-36 cursor-pointer [color-scheme:dark]"
            />
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleSave}
            className="p-1.5 rounded-lg bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 transition-colors cursor-pointer animate-none"
            aria-label="Save edits"
          >
            <Check className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => {
              setIsEditing(false);
              setEditTitle(task.title);
              setEditPriority(task.priority);
              setEditCategory(task.category);
              setEditDueDate(task.due_date ? task.due_date.substring(0, 16) : '');
            }}
            className="p-1.5 rounded-lg bg-red-500/10 hover:bg-red-500/20 text-red-400 transition-colors cursor-pointer animate-none"
            aria-label="Cancel edits"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>
    );
  }

  const iconConfig = categoryIcons[task.category] ?? categoryIcons.other;
  const { Icon } = iconConfig;
  const priorityClass = PRIORITY_STYLES[task.priority] ?? PRIORITY_STYLES.medium;

  return (
    <div className="bg-[#0d1222]/20 border border-slate-900 rounded-xl p-4 flex items-center justify-between gap-4 hover:border-slate-800 transition-all group">
      <div className="flex items-center gap-4 min-w-0 flex-1">
        <button
          type="button"
          onClick={() => onToggle?.(task.id)}
          className="flex-shrink-0"
          aria-label={task.isCompleted ? 'Mark incomplete' : 'Mark complete'}
        >
          {task.isCompleted ? (
            <CheckCircle2 className="w-5 h-5 text-[#a855f7]" />
          ) : (
            <Circle className="w-5 h-5 text-slate-600 group-hover:text-slate-500" />
          )}
        </button>
        <div
          className={`w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 ${iconConfig.bg}`}
        >
          <Icon className={`w-4 h-4 ${iconConfig.text}`} />
        </div>
        <div className="min-w-0 flex-1">
          <p
            className={`text-sm font-medium truncate ${task.isCompleted ? 'text-slate-500 line-through' : 'text-white'
              }`}
          >
            {task.title}
          </p>
          <div className="flex items-center gap-2 mt-1 flex-wrap">
            {task.subtitle && (
              <span className="text-xs text-slate-500 truncate">{task.subtitle}</span>
            )}
            <span className="text-[10px] px-2 py-0.5 rounded-full bg-slate-800/80 text-slate-400 border border-slate-700/60 capitalize">
              {task.category}
            </span>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-3 flex-shrink-0">
        <span
          className={`text-[10px] font-medium px-2 py-0.5 rounded-full border capitalize ${priorityClass}`}
        >
          {task.priority}
        </span>
        <span className="text-xs text-slate-500 w-16 text-right">{task.time}</span>
        <button
          type="button"
          onClick={() => setIsEditing(true)}
          className="p-1.5 rounded-lg text-slate-500 hover:text-indigo-400 hover:bg-indigo-500/10 transition-colors cursor-pointer"
          aria-label="Edit task"
        >
          <Edit2 className="w-3.5 h-3.5" />
        </button>
        <button
          type="button"
          onClick={() => onDelete?.(task.id)}
          className="p-1.5 rounded-lg text-slate-500 hover:text-red-400 hover:bg-red-500/10 transition-colors cursor-pointer"
          aria-label="Delete task"
        >
          <Trash2 className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}
