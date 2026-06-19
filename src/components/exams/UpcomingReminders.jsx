import { Bell, BookOpen, FlaskConical, MessageCircle, ClipboardList } from 'lucide-react';
import Card from '../ui/Card';
import { TYPE_STYLES, getReminderCountdown } from './examUtils';

const typeIcons = {
  'Theory Exam': BookOpen,
  'Lab Exam': FlaskConical,
  Viva: MessageCircle,
  Quiz: ClipboardList,
};

export default function UpcomingReminders({ reminders, onViewAll, remindersEnabled, onToggleReminder }) {
  return (
    <Card title="Upcoming Reminders">
      <div className="flex justify-end -mt-8 mb-3">
        <button
          type="button"
          onClick={onViewAll}
          className="text-xs text-[#a855f7] hover:text-[#c084fc] transition-colors cursor-pointer"
        >
          View All
        </button>
      </div>
      <ul className="space-y-3">
        {reminders.map((item) => {
          const styles = TYPE_STYLES[item.type] ?? TYPE_STYLES['Theory Exam'];
          const Icon = typeIcons[item.type] ?? BookOpen;
          const countdown = getReminderCountdown(item.daysLeftInt, item.daysLeftText);
          const isReminderActive = remindersEnabled?.includes(item.id);

          return (
            <li
              key={item.id}
              className="flex items-center gap-3 p-3 rounded-xl bg-[#0c0f1d]/60 border border-slate-800/40"
            >
              <div
                className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${styles.iconBg}`}
              >
                <Icon className={`w-4 h-4 ${styles.iconText}`} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-medium text-white truncate">{item.title}</p>
                <p className="text-[10px] text-slate-500 mt-0.5">
                  {item.date} · {item.timeWindow}
                </p>
              </div>
              <span className={`text-[10px] font-medium flex-shrink-0 ${countdown.color}`}>
                {countdown.text}
              </span>
              <button
                type="button"
                onClick={() => {
                  onToggleReminder?.(item.id);
                  alert(isReminderActive ? `Reminder removed for ${item.title}` : `Reminder set for ${item.title}`);
                }}
                className={`p-1.5 rounded-lg transition-colors flex-shrink-0 ${
                  isReminderActive
                    ? 'text-[#a855f7] bg-[#6366f1]/15 hover:bg-[#6366f1]/25'
                    : 'text-slate-500 hover:text-[#a855f7] hover:bg-[#6366f1]/10'
                }`}
                aria-label="Toggle reminder"
              >
                <Bell className="w-3.5 h-3.5" />
              </button>
            </li>
          );
        })}
      </ul>
    </Card>
  );
}
