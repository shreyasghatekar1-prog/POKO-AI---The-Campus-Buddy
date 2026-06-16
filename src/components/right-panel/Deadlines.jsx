import Card from '../ui/Card';

const urgencyStyles = {
  red: 'bg-red-500/15 text-red-400 border-red-500/20',
  amber: 'bg-amber-500/15 text-amber-400 border-amber-500/20',
  green: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/20',
};

export default function Deadlines({ deadlines }) {
  return (
    <Card title="Upcoming Deadlines">
      {deadlines.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-6 text-center text-slate-500">
          <p className="text-sm">No upcoming exams.</p>
          <p className="text-xs text-slate-600 mt-1">You're all caught up!</p>
        </div>
      ) : (
        <ul className="space-y-4">
          {deadlines.map((deadline) => (
            <li key={deadline.title} className="flex items-center justify-between gap-2">
              <div className="min-w-0">
                <p className="text-sm text-white truncate">{deadline.title}</p>
                <p className="text-xs text-slate-500 mt-0.5">{deadline.date}</p>
              </div>
              <span
                className={`flex-shrink-0 text-[10px] font-medium px-2 py-1 rounded-full border ${urgencyStyles[deadline.urgency]}`}
              >
                {deadline.daysLeftLabel}
              </span>
            </li>
          ))}
        </ul>
      )}
    </Card>
  );
}
