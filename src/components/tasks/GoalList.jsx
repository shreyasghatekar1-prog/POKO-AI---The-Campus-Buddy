import GoalRow from './GoalRow';

export default function GoalList({ goals = [], onUpdateGoal, onDeleteGoal }) {
  if (goals.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center p-8 bg-[#0d1222]/10 border border-dashed border-slate-800 rounded-2xl text-center">
        <p className="text-sm text-slate-500">No active goals found. Let's create one!</p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {goals.map((goal) => (
        <GoalRow
          key={goal.id}
          goal={goal}
          onUpdate={onUpdateGoal}
          onDelete={onDeleteGoal}
        />
      ))}
    </div>
  );
}
