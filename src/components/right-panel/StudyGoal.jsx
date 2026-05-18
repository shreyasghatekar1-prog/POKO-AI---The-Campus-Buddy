import Card from '../ui/Card';
import ProgressBar from '../ui/ProgressBar';

export default function StudyGoal({ goal }) {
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
      <p className="text-xs text-slate-400 leading-relaxed">{goal.message}</p>
    </Card>
  );
}
