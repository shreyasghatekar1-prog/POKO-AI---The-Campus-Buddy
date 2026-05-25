import { ArrowRight, Clock } from 'lucide-react';
import { Cell, Pie, PieChart, ResponsiveContainer } from 'recharts';
import Card from '../../ui/Card';

export default function TodayPlanSummary({ stats, totalStudyTime, onNavigate }) {
  const pieData = [
    { name: 'completed', value: stats.completionPercent },
    { name: 'remaining', value: 100 - stats.completionPercent },
  ];

  return (
    <Card title="Today's Plan Summary">
      <div className="flex gap-4 mb-4">
        <div className="relative w-24 h-24 flex-shrink-0">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={pieData}
                cx="50%"
                cy="50%"
                innerRadius={32}
                outerRadius={44}
                startAngle={90}
                endAngle={-270}
                dataKey="value"
                isAnimationActive={false}
              >
                <Cell fill="#22c55e" stroke="none" />
                <Cell fill="#1e293b" stroke="none" />
              </Pie>
            </PieChart>
          </ResponsiveContainer>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-sm font-bold text-white">{stats.completionPercent}%</span>
            <span className="text-[8px] text-slate-500 text-center leading-tight">Completed</span>
          </div>
        </div>
        <ul className="flex-1 space-y-2.5 py-1">
          <li className="flex items-center justify-between text-sm">
            <span className="text-slate-400">Completed</span>
            <span className="font-semibold text-emerald-400">{stats.completed}</span>
          </li>
          <li className="flex items-center justify-between text-sm">
            <span className="text-slate-400">Pending</span>
            <span className="font-semibold text-white">{stats.pending}</span>
          </li>
          <li className="flex items-center justify-between text-sm">
            <span className="text-slate-400">Total Tasks</span>
            <span className="font-semibold text-white">{stats.total}</span>
          </li>
        </ul>
      </div>
      <div className="flex items-center gap-2 text-sm text-slate-400 mb-4 pb-4 border-b border-slate-800/40">
        <Clock className="w-4 h-4 text-[#a855f7]" />
        <span>{totalStudyTime} Total Study Time</span>
      </div>
      <button
        type="button"
        onClick={() => onNavigate?.('Dashboard')}
        className="flex items-center gap-1 text-sm text-[#a855f7] hover:text-[#c084fc] transition-colors"
      >
        View on Dashboard
        <ArrowRight className="w-4 h-4" />
      </button>
    </Card>
  );
}
