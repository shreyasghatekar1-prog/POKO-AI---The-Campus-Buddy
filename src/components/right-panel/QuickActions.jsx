import {
  Upload,
  FileText,
  HelpCircle,
  Layers,
  Code2,
  CalendarDays,
} from 'lucide-react';
import Card from '../ui/Card';

const iconMap = {
  Upload,
  FileText,
  HelpCircle,
  Layers,
  Code2,
  CalendarDays,
};

export default function QuickActions({ actions, onAction }) {
  return (
    <Card title="Quick Actions">
      <div className="grid grid-cols-2 gap-3">
        {actions.map((action) => {
          const Icon = iconMap[action.icon];
          return (
            <button
              key={action.label}
              type="button"
              onClick={() => onAction?.(action.label)}
              className="flex flex-col items-center justify-center gap-2 p-4 rounded-xl bg-[#0c0f1d] border border-slate-800/60 hover:border-indigo-500/30 hover:bg-[#0c0f1d]/80 transition-colors focus:outline-none"
            >
              {Icon && <Icon className="w-5 h-5 text-[#a855f7]" />}
              <span className="text-xs text-slate-300 text-center leading-tight">
                {action.label}
              </span>
            </button>
          );
        })}
      </div>
    </Card>
  );
}
