import {
  Plus,
  CalendarDays,
  FileText,
  FolderOpen,
  BookMarked,
  BarChart3,
} from 'lucide-react';
import Card from '../ui/Card';

const actions = [
  { label: 'Add Assessment', Icon: Plus },
  { label: 'Study Planner', Icon: CalendarDays },
  { label: 'Syllabus Tracker', Icon: FileText },
  { label: 'Previous Papers', Icon: FolderOpen },
  { label: 'Revision Notes', Icon: BookMarked },
  { label: 'Performance Analytics', Icon: BarChart3 },
];

export default function ExamsQuickActions({ onAddClick, onNavigate }) {
  const handleClick = (label) => {
    if (label === 'Add Assessment') {
      onAddClick?.();
    } else if (label === 'Study Planner') {
      onNavigate?.('Tasks & Goals');
    } else if (label === 'Syllabus Tracker') {
      onNavigate?.('Study Hub');
    } else if (label === 'Previous Papers') {
      onNavigate?.('Study Hub');
    } else if (label === 'Revision Notes') {
      onNavigate?.('Notes');
    } else if (label === 'Performance Analytics') {
      onNavigate?.('Dashboard');
    }
  };

  return (
    <Card title="Quick Actions" className="h-full">
      <div className="grid grid-cols-2 gap-3">
        {actions.map((action) => (
          <button
            key={action.label}
            type="button"
            onClick={() => handleClick(action.label)}
            className="flex flex-col items-center justify-center gap-2 p-3 rounded-xl bg-[#0c0f1d] border border-slate-800/60 hover:border-indigo-500/30 transition-colors"
          >
            <action.Icon className="w-5 h-5 text-[#a855f7]" />
            <span className="text-[10px] text-slate-300 text-center leading-tight">
              {action.label}
            </span>
          </button>
        ))}
      </div>
    </Card>
  );
}
