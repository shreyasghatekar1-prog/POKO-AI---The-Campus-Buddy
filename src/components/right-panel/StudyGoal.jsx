import Card from '../ui/Card';
import ProgressBar from '../ui/ProgressBar';

export default function StudyGoal({ goal, onAddHours, addingHours }) {
  const percent = Math.round((goal.current / goal.target) * 100);

  return (
    <Card title="Study Goal">
      <div className="flex items-center justify-between mb-2">
        <span className="text-sm text-white font-medium">
          {goal.current} / {goal.target} Hours
        </span>
        <span className="text-sm text-[#a855f7] font-medium">{percent}%</span>
      </div>
      <ProgressBar percent={percent} className="mb-3" />
      <p className="text-xs text-slate-400 leading-relaxed mb-3">{goal.message}</p>
      <button
        type="button"
        onClick={() => onAddHours?.(1)}
        disabled={addingHours || goal.current >= goal.target}
        className="w-full py-2 rounded-xl bg-[#5b21b6] hover:bg-[#6d28d9] disabled:opacity-50 text-sm font-medium transition-colors"
      >
        {addingHours ? 'Saving...' : '+ Log 1 study hour'}
      </button>
    </Card>
  );
}
