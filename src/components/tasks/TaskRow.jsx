import {
  BookOpen,
  CheckCircle2,
  Circle,
  Dumbbell,
  LayoutList,
  MoreVertical,
  Trash2,
} from 'lucide-react';
import { PRIORITY_STYLES } from './taskUtils';

const categoryIcons = {
  study: { Icon: BookOpen, bg: 'bg-indigo-500/20', text: 'text-indigo-400' },
  personal: { Icon: Dumbbell, bg: 'bg-pink-500/20', text: 'text-pink-400' },
  other: { Icon: LayoutList, bg: 'bg-blue-500/20', text: 'text-blue-400' },
};

export default function TaskRow({ task, onToggle, onDelete }) {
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
            <span className="text-[10px] px-2 py-0.5 rounded-full bg-slate-800/80 text-slate-400 border border-slate-700/60">
              {task.tag}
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
          onClick={() => onDelete?.(task.id)}
          className="p-1.5 rounded-lg text-slate-500 hover:text-red-400 hover:bg-red-500/10 transition-colors cursor-pointer"
          aria-label="Delete task"
        >
          <Trash2 className="w-3.5 h-3.5" />
        </button>
        <button
          type="button"
          className="p-1 text-slate-500 hover:text-white transition-colors"
          aria-label="Task options"
        >
          <MoreVertical className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
