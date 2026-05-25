import { Calendar, Clock, Plus, Target } from 'lucide-react';
import Card from '../../ui/Card';

const actions = [
  { label: 'Add Task', Icon: Plus },
  { label: 'Add Goal', Icon: Target },
  { label: 'View Calendar', Icon: Calendar },
  { label: 'Study Timer', Icon: Clock },
];

export default function TasksQuickActions() {
  return (
    <Card title="Quick Actions">
      <div className="grid grid-cols-2 gap-3">
        {actions.map((action) => (
          <button
            key={action.label}
            type="button"
            className="flex flex-col items-center justify-center gap-2 p-4 rounded-xl bg-[#0c0f1d] border border-slate-800/60 hover:border-indigo-500/30 transition-colors"
          >
            <action.Icon className="w-5 h-5 text-[#a855f7]" />
            <span className="text-xs text-slate-300">{action.label}</span>
          </button>
        ))}
      </div>
    </Card>
  );
}
