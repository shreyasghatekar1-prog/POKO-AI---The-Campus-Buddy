import Card from '../../ui/Card';

const LEGEND = [
  { label: 'High Completion', color: 'bg-emerald-500' },
  { label: 'Medium', color: 'bg-orange-500' },
  { label: 'Low', color: 'bg-red-500' },
  { label: 'No Data', color: 'bg-slate-600' },
];

const HEATMAP = [
  null, null, null, 1, 2, 3, 0,
  1, 2, 3, 2, 1, 0, null,
  2, 3, 3, 2, 1, 2, 3,
  1, 2, 2, 3, 3, 2, 1,
  0, 1, 2, 3, 3, 2, 1,
];

const heatColors = {
  0: 'bg-slate-700/50',
  1: 'bg-red-500/60',
  2: 'bg-orange-500/60',
  3: 'bg-emerald-500/60',
};

const WEEKDAYS = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];

export default function MonthlyOverview({ month, year, highlightDay }) {
  const daysInMonth = 31;
  const firstDayOffset = 3;

  const cells = [];
  for (let i = 0; i < firstDayOffset; i += 1) cells.push(null);
  for (let d = 1; d <= daysInMonth; d += 1) {
    const heat = HEATMAP[d - 1] ?? 0;
    cells.push({ day: d, heat });
  }

  return (
    <Card title="Monthly Overview">
      <p className="text-sm font-medium text-white mb-3">
        {month} {year}
      </p>
      <div className="grid grid-cols-7 gap-1 mb-2">
        {WEEKDAYS.map((d, i) => (
          <span key={`${d}-${i}`} className="text-[10px] text-slate-600 text-center py-1">
            {d}
          </span>
        ))}
        {cells.map((cell, i) =>
          cell ? (
            <div
              key={i}
              className={`aspect-square rounded-md flex items-center justify-center text-[10px] font-medium ${
                cell.day === highlightDay
                  ? 'bg-[#6366f1] text-white ring-2 ring-indigo-400/50'
                  : `${heatColors[cell.heat]} text-slate-300`
              }`}
            >
              {cell.day}
            </div>
          ) : (
            <div key={i} />
          )
        )}
      </div>
      <div className="flex flex-wrap gap-3 pt-3 border-t border-slate-800/40">
        {LEGEND.map((item) => (
          <span key={item.label} className="flex items-center gap-1.5 text-[10px] text-slate-500">
            <span className={`w-2 h-2 rounded-full ${item.color}`} />
            {item.label}
          </span>
        ))}
      </div>
    </Card>
  );
}
