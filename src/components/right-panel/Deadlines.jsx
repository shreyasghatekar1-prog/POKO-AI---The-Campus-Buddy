import Card from '../ui/Card';

const urgencyStyles = {
  red: 'bg-red-500/15 text-red-400 border-red-500/20',
  amber: 'bg-amber-500/15 text-amber-400 border-amber-500/20',
  green: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/20',
};

export default function Deadlines({ deadlines, onCycle, cyclingId }) {
  return (
    <Card title="Upcoming Deadlines">
<<<<<<< Updated upstream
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
=======
      <p className="text-[10px] text-slate-600 -mt-2 mb-3">Click to update urgency or mark done</p>
      <ul className="space-y-4">
        {deadlines.map((deadline) => (
          <li key={deadline.id ?? deadline.title}>
            <button
              type="button"
              onClick={() => onCycle?.(deadline.id)}
              disabled={cyclingId === deadline.id}
              className={`w-full flex items-center justify-between gap-2 text-left rounded-lg p-1 -m-1 hover:bg-white/5 transition-colors disabled:opacity-60 ${
                deadline.done ? 'opacity-60' : ''
              }`}
            >
              <div className="min-w-0">
                <p
                  className={`text-sm truncate ${
                    deadline.done ? 'text-slate-500 line-through' : 'text-white'
                  }`}
                >
                  {deadline.title}
                </p>
                <p className="text-xs text-slate-500 mt-0.5">{deadline.date}</p>
              </div>
              <span
                className={`flex-shrink-0 text-[10px] font-medium px-2 py-1 rounded-full border ${
                  urgencyStyles[deadline.urgency] ?? urgencyStyles.amber
                }`}
              >
                {deadline.daysLeftLabel}
              </span>
            </button>
          </li>
        ))}
      </ul>
>>>>>>> Stashed changes
    </Card>
  );
}
