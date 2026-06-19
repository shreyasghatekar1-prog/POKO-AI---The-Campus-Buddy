import { Trophy, Calendar, Hourglass, ArrowRight } from 'lucide-react';
import Card from '../../ui/Card';

export default function GoalAnalytics({ goals = [], onNavigate }) {
  const totalGoals = goals.length;
  const completedGoals = goals.filter((g) => g.status === 'completed' || g.current_value >= g.target_value).length;
  
  // Calculate average completion percent
  let avgCompletionPercent = 0;
  let totalTarget = 0;
  let totalCurrent = 0;
  
  if (totalGoals > 0) {
    goals.forEach((g) => {
      totalTarget += g.target_value;
      totalCurrent += g.current_value;
    });
    avgCompletionPercent = totalTarget > 0 ? Math.round((totalCurrent / totalTarget) * 100) : 0;
  }

  // Find closest deadline remaining days
  let closestRemainingDays = null;
  goals.forEach((g) => {
    if (g.deadline && g.status !== 'completed' && g.current_value < g.target_value) {
      const remainingTime = new Date(g.deadline) - new Date();
      const days = Math.ceil(remainingTime / (1000 * 60 * 60 * 24));
      if (closestRemainingDays === null || (days >= 0 && days < closestRemainingDays)) {
        closestRemainingDays = days;
      }
    }
  });

  return (
    <Card title="Goal Analytics">
      <div className="space-y-4">
        {/* Visual Progress ring/bar info */}
        <div className="flex gap-4 items-center">
          <div className="relative w-16 h-16 rounded-full border-4 border-indigo-500/20 flex items-center justify-center flex-shrink-0">
            <span className="text-xs font-bold text-white">{avgCompletionPercent}%</span>
            <div
              className="absolute inset-0 rounded-full border-4 border-indigo-500 border-t-transparent border-r-transparent animate-none"
              style={{ transform: `rotate(${avgCompletionPercent * 3.6}deg)` }}
            />
          </div>
          <div>
            <h4 className="text-xs font-semibold text-slate-300">Overall Goal Progress</h4>
            <p className="text-[10px] text-slate-500 mt-0.5">Calculated across {totalGoals} active targets</p>
          </div>
        </div>

        {/* Detailed Stats */}
        <ul className="space-y-2.5 pt-3 border-t border-slate-800/40 text-xs">
          <li className="flex items-center justify-between">
            <span className="text-slate-400 flex items-center gap-1.5">
              <Trophy className="w-3.5 h-3.5 text-yellow-500" />
              Completed Goals
            </span>
            <span className="font-semibold text-emerald-400">{completedGoals} / {totalGoals}</span>
          </li>
          <li className="flex items-center justify-between">
            <span className="text-slate-400 flex items-center gap-1.5">
              <Hourglass className="w-3.5 h-3.5 text-indigo-400" />
              Days Remaining
            </span>
            <span className="font-semibold text-white">
              {closestRemainingDays !== null
                ? closestRemainingDays === 0
                  ? 'Due Today'
                  : `${closestRemainingDays} days left`
                : 'No active deadline'}
            </span>
          </li>
          <li className="flex items-center justify-between">
            <span className="text-slate-400 flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-purple-400" />
              Progress Logs
            </span>
            <span className="font-semibold text-white">
              {totalCurrent} / {totalTarget} target units
            </span>
          </li>
        </ul>

        {/* Progress Bar */}
        <div className="w-full h-1.5 rounded-full bg-slate-800 overflow-hidden">
          <div
            className="h-full rounded-full bg-indigo-500 transition-all duration-500"
            style={{ width: `${avgCompletionPercent}%` }}
          />
        </div>

        <button
          type="button"
          onClick={() => onNavigate?.('Dashboard')}
          className="flex items-center gap-1 text-xs text-[#a855f7] hover:text-[#c084fc] transition-colors pt-2 border-t border-slate-800/40"
        >
          View study streak on Dashboard
          <ArrowRight className="w-3 h-3" />
        </button>
      </div>
    </Card>
  );
}
