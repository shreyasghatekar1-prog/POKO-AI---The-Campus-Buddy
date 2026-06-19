import Card from '../../ui/Card';

const LEGEND = [
  { label: 'Completed', color: 'bg-emerald-500/60' },
  { label: 'Pending', color: 'bg-orange-500/60' },
  { label: 'Overdue', color: 'bg-red-500/60' },
  { label: 'No Tasks', color: 'bg-slate-700/50' },
];

const WEEKDAYS = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];

export default function MonthlyOverview({ tasks = [], currentDate, onSelectDate }) {
  const dateObj = currentDate || new Date();
  const year = dateObj.getFullYear();
  const month = dateObj.getMonth();

  const firstDayOffset = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const cells = [];
  // Offset cells
  for (let i = 0; i < firstDayOffset; i += 1) {
    cells.push(null);
  }

  // Active days cells
  const now = new Date();
  for (let d = 1; d <= daysInMonth; d += 1) {
    const dayDateObj = new Date(year, month, d);
    
    // Find all tasks for this specific day
    const dayTasks = tasks.filter((t) => {
      if (!t.due_date) return false;
      const tDate = new Date(t.due_date);
      return (
        tDate.getFullYear() === year &&
        tDate.getMonth() === month &&
        tDate.getDate() === d
      );
    });

    let status = 'none'; // 'none' | 'completed' | 'overdue' | 'pending'
    if (dayTasks.length > 0) {
      const allCompleted = dayTasks.every((t) => t.isCompleted);
      if (allCompleted) {
        status = 'completed';
      } else {
        const hasOverdue = dayTasks.some(
          (t) => !t.isCompleted && new Date(t.due_date) < now
        );
        status = hasOverdue ? 'overdue' : 'pending';
      }
    }

    cells.push({ day: d, status, date: dayDateObj });
  }

  const heatColors = {
    none: 'bg-slate-700/30 text-slate-500 hover:bg-slate-700/50',
    completed: 'bg-emerald-500/60 text-white font-semibold hover:bg-emerald-500/80',
    pending: 'bg-orange-500/60 text-white font-semibold hover:bg-orange-500/80',
    overdue: 'bg-red-500/60 text-white font-semibold hover:bg-red-500/80',
  };

  const formattedMonth = dateObj.toLocaleString('default', { month: 'long' });

  return (
    <Card title="Monthly Overview">
      <p className="text-sm font-medium text-white mb-3">
        {formattedMonth} {year}
      </p>
      <div className="grid grid-cols-7 gap-1 mb-2">
        {WEEKDAYS.map((d, i) => (
          <span key={`${d}-${i}`} className="text-[10px] text-slate-600 text-center py-1">
            {d}
          </span>
        ))}
        {cells.map((cell, i) =>
          cell ? (
            <button
              key={i}
              type="button"
              onClick={() => onSelectDate?.(cell.date)}
              className={`aspect-square rounded-md flex items-center justify-center text-[10px] font-medium transition-all ${
                cell.day === dateObj.getDate() &&
                cell.date.getMonth() === dateObj.getMonth() &&
                cell.date.getFullYear() === dateObj.getFullYear()
                  ? 'bg-[#6366f1] text-white ring-2 ring-indigo-400/50 scale-105'
                  : `${heatColors[cell.status]}`
              }`}
            >
              {cell.day}
            </button>
          ) : (
            <div key={i} />
          )
        )}
      </div>
      <div className="flex flex-wrap gap-2 pt-3 border-t border-slate-800/40">
        {LEGEND.map((item) => (
          <span key={item.label} className="flex items-center gap-1 text-[9px] text-slate-500">
            <span className={`w-1.5 h-1.5 rounded-full ${item.color}`} />
            {item.label}
          </span>
        ))}
      </div>
    </Card>
  );
}
