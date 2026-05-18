import { ArrowRight } from 'lucide-react';

function RadialProgress({ percent }) {
  const radius = 52;
  const stroke = 10;
  const normalizedRadius = radius - stroke / 2;
  const circumference = normalizedRadius * 2 * Math.PI;
  const strokeDashoffset = circumference - (percent / 100) * circumference;

  return (
    <div className="relative w-[130px] h-[130px] flex-shrink-0">
      <svg width="130" height="130" className="-rotate-90">
        <defs>
          <linearGradient id="curriculumGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#6366f1" />
            <stop offset="100%" stopColor="#a855f7" />
          </linearGradient>
        </defs>
        <circle
          cx="65"
          cy="65"
          r={normalizedRadius}
          fill="none"
          stroke="#1e293b"
          strokeWidth={stroke}
        />
        <circle
          cx="65"
          cy="65"
          r={normalizedRadius}
          fill="none"
          stroke="url(#curriculumGradient)"
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-2xl font-bold text-white">{percent}%</span>
        <span className="text-[10px] text-slate-500 text-center leading-tight">
          Overall
          <br />
          Progress
        </span>
      </div>
    </div>
  );
}

const legendItems = [
  { key: 'completed', label: 'Completed', color: 'bg-emerald-500', countKey: 'completed' },
  { key: 'inProgress', label: 'In Progress', color: 'bg-indigo-500', countKey: 'inProgress' },
  { key: 'notStarted', label: 'Not Started', color: 'bg-red-500', countKey: 'notStarted' },
];

export default function CurriculumOverviewCard({ overview }) {
  return (
    <div className="col-span-1 bg-[#0d1222]/60 border border-slate-800/60 rounded-2xl p-6 flex flex-col">
      <h2 className="text-lg font-semibold text-white mb-5">Curriculum Overview</h2>

      <div className="flex items-center gap-4 flex-1">
        <RadialProgress percent={overview.overallProgress} />
        <ul className="space-y-3 flex-1 min-w-0">
          {legendItems.map((item) => (
            <li key={item.key} className="flex items-center gap-2">
              <span className={`w-2 h-2 rounded-full flex-shrink-0 ${item.color}`} />
              <span className="text-xs text-slate-400">
                {item.label}{' '}
                <span className="text-white font-medium">{overview[item.countKey]} Subjects</span>
              </span>
            </li>
          ))}
        </ul>
      </div>

      <button
        type="button"
        className="flex items-center gap-1 text-sm text-[#a855f7] hover:text-[#c084fc] transition-colors mt-5 pt-4 border-t border-slate-800/40"
      >
        View Progress Analytics
        <ArrowRight className="w-4 h-4" />
      </button>
    </div>
  );
}
