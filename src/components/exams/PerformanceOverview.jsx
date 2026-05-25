import { Cell, Pie, PieChart, ResponsiveContainer } from 'recharts';
import Card from '../ui/Card';

const COLORS = {
  'Theory Exams': '#a855f7',
  'Lab Exams': '#22c55e',
  Viva: '#3b82f6',
  Quizzes: '#f97316',
};

export default function PerformanceOverview({ breakdown }) {
  const chartData = breakdown.map((item) => ({
    name: item.label,
    value: item.percent,
    fill: COLORS[item.label],
  }));

  return (
    <Card title="Performance Overview" className="h-full">
      <div className="flex items-center gap-4">
        <div className="w-32 h-32 flex-shrink-0">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={chartData}
                cx="50%"
                cy="50%"
                innerRadius={36}
                outerRadius={56}
                paddingAngle={2}
                dataKey="value"
                isAnimationActive={false}
              >
                {chartData.map((entry) => (
                  <Cell key={entry.name} fill={entry.fill} stroke="none" />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
        </div>
        <ul className="flex-1 space-y-2.5">
          {breakdown.map((item) => (
            <li key={item.label} className="flex items-center justify-between text-xs">
              <span className="flex items-center gap-2 text-slate-400">
                <span
                  className="w-2 h-2 rounded-full"
                  style={{ backgroundColor: COLORS[item.label] }}
                />
                {item.label}
              </span>
              <span className="text-white font-semibold">{item.percent}%</span>
            </li>
          ))}
        </ul>
      </div>
    </Card>
  );
}
