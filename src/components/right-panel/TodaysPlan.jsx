import { CheckCircle2, Circle } from 'lucide-react';
import { Cell, Pie, PieChart, ResponsiveContainer } from 'recharts';
import Card from '../ui/Card';

<<<<<<< Updated upstream
export default function TodaysPlan({ plan, onToggleTask }) {
=======
export default function TodaysPlan({ plan, onToggleTask, togglingTaskId }) {
>>>>>>> Stashed changes
  const { completionPercent, tasks } = plan;
  const pieData = [
    { name: 'completed', value: completionPercent },
    { name: 'remaining', value: 100 - completionPercent },
  ];

  return (
    <Card title="Today's Plan">
      <p className="text-[10px] text-slate-600 -mt-2 mb-3">Click a task to mark done / undone</p>
      <div className="flex flex-col items-center mb-5 pointer-events-none">
        <div className="relative w-36 h-36">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={pieData}
                cx="50%"
                cy="50%"
                innerRadius={52}
                outerRadius={68}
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
            <span className="text-2xl font-bold text-white">{completionPercent}%</span>
            <span className="text-[10px] text-slate-500 text-center leading-tight">
              Tasks
              <br />
              Completed
            </span>
          </div>
        </div>
      </div>

<<<<<<< Updated upstream
      {tasks.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-6 text-center text-slate-500">
          <p className="text-sm">No tasks for today.</p>
          <p className="text-xs text-slate-600 mt-1">Add a task in the Tasks & Goals page.</p>
        </div>
      ) : (
        <ul className="space-y-3">
          {tasks.map((task) => (
            <li key={task.id || task.title} className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => onToggleTask?.(task.id, task.completed)}
                className="focus:outline-none hover:text-white rounded-full flex-shrink-0"
                aria-label={task.completed ? 'Mark task as incomplete' : 'Mark task as complete'}
              >
                {task.completed ? (
                  <CheckCircle2 className="w-5 h-5 text-green-500" />
                ) : (
                  <Circle className="w-5 h-5 text-slate-600 hover:text-slate-400 transition-colors" />
                )}
              </button>
=======
      <ul className="space-y-3">
        {tasks.map((task) => (
          <li key={task.id ?? task.title}>
            <button
              type="button"
              onClick={() => onToggleTask?.(task.id)}
              disabled={togglingTaskId === task.id}
              className="w-full flex items-center gap-3 text-left hover:bg-white/5 rounded-lg p-1 -m-1 transition-colors disabled:opacity-60"
            >
              {task.completed ? (
                <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0" />
              ) : (
                <Circle className="w-5 h-5 text-slate-600 flex-shrink-0" />
              )}
>>>>>>> Stashed changes
              <div className="flex-1 min-w-0">
                <p
                  className={`text-sm truncate ${
                    task.completed ? 'text-slate-500 line-through' : 'text-white'
                  }`}
                >
                  {task.title}
                </p>
                <p className="text-xs text-slate-500">{task.time}</p>
              </div>
<<<<<<< Updated upstream
            </li>
          ))}
        </ul>
      )}
=======
            </button>
          </li>
        ))}
      </ul>
>>>>>>> Stashed changes
    </Card>
  );
}
