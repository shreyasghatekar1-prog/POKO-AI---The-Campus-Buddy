import { useState } from 'react';
import {
  Bell,
  BookOpen,
  ClipboardList,
  FlaskConical,
  MessageCircle,
  MoreVertical,
  Calendar,
  Trash2,
} from 'lucide-react';
import { TYPE_STYLES, getDaysLeftStyle } from './examUtils';

const typeIcons = {
  'Theory Exam': BookOpen,
  'Lab Exam': FlaskConical,
  Viva: MessageCircle,
  Quiz: ClipboardList,
};

export default function AssessmentRow({ assessment, onDelete, isReminderActive, onToggleReminder }) {
  const styles = TYPE_STYLES[assessment.type] ?? TYPE_STYLES['Theory Exam'];
  const Icon = typeIcons[assessment.type] ?? BookOpen;
  const daysLeftClass = getDaysLeftStyle(assessment.daysLeftInt);

  return (
    <div className="bg-[#0d1222]/20 border border-slate-900 rounded-xl p-4 flex items-center gap-4 hover:border-slate-800 transition-all">
      <div
        className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${styles.iconBg}`}
      >
        <Icon className={`w-5 h-5 ${styles.iconText}`} />
      </div>

      <div className="flex-1 min-w-0">
        <p className="text-sm font-semibold text-white truncate">{assessment.title}</p>
        <p className="text-xs text-slate-500 mt-0.5 truncate">{assessment.subtitle}</p>
        <div className="flex items-center gap-2 mt-2 flex-wrap">
          <span
            className={`text-[10px] px-2 py-0.5 rounded-full border font-medium ${styles.pill}`}
          >
            {assessment.type}
          </span>
          <span className="text-[10px] text-slate-500 flex items-center gap-1">
            <Calendar className="w-3 h-3" />
            {assessment.date} · {assessment.timeWindow}
          </span>
        </div>
      </div>

      <div className="flex items-center gap-3 flex-shrink-0">
        <span className={`text-xs font-medium ${daysLeftClass}`}>{assessment.daysLeftText}</span>
        <button
          type="button"
          onClick={() => {
            onToggleReminder?.(assessment.id);
            alert(isReminderActive ? `Reminder removed for ${assessment.title}` : `Reminder set for ${assessment.title}`);
          }}
          className={`p-2 rounded-lg transition-colors hover:bg-[#6366f1]/10 ${
            isReminderActive ? 'text-[#a855f7]' : 'text-slate-500 hover:text-[#a855f7]'
          }`}
          aria-label="Set reminder"
        >
          <Bell className="w-4 h-4" />
        </button>
        <button
          type="button"
          onClick={() => onDelete?.(assessment.id)}
          className="p-2 rounded-lg text-slate-500 hover:text-red-400 hover:bg-red-500/10 transition-colors cursor-pointer"
          aria-label="Delete assessment"
        >
          <Trash2 className="w-4 h-4" />
        </button>
        <button
          type="button"
          onClick={() => alert(`Assessment Details:\n\nTitle: ${assessment.title}\nType: ${assessment.type}\nDate: ${assessment.date}\nTime: ${assessment.timeWindow}\nLocation: ${assessment.subtitle}`)}
          className="p-1 text-slate-500 hover:text-white transition-colors cursor-pointer"
          aria-label="Options"
        >
          <MoreVertical className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
