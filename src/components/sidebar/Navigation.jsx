import {
  LayoutDashboard,
  MessageSquare,
  BookOpen,
  CheckSquare,
  FileText,
  FolderOpen,
  GraduationCap,
  TrendingUp,
  Calendar,
  Bell,
  Settings,
} from 'lucide-react';

const iconMap = {
  LayoutDashboard,
  MessageSquare,
  BookOpen,
  CheckSquare,
  FileText,
  FolderOpen,
  GraduationCap,
  TrendingUp,
  Calendar,
  Bell,
  Settings,
};

export default function Navigation({ items, onNavigate, compact = false }) {
  return (
    <nav className={`${compact ? 'px-0 py-1' : 'flex-1 px-3 py-2'} space-y-0.5 overflow-y-auto`}>
      {items.map((item) => {
        const Icon = iconMap[item.icon];
        return (
          <button
            key={item.label}
            type="button"
            onClick={() => onNavigate?.(item.label)}
            className={`w-full flex items-center gap-3 px-3 ${compact ? 'py-2' : 'py-2.5'} rounded-xl text-sm font-medium transition-colors ${
              item.active
                ? 'bg-[#6366f1]/20 text-[#a855f7]'
                : 'text-slate-400 hover:text-white hover:bg-white/5'
            }`}
          >
            {Icon && <Icon className="w-4 h-4 flex-shrink-0" />}
            <span className="truncate">{item.label}</span>
          </button>
        );
      })}
    </nav>
  );
}
