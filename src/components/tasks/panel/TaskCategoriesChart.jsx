import { Cell, Pie, PieChart, ResponsiveContainer } from 'recharts';
import Card from '../../ui/Card';
import { CATEGORY_COLORS } from '../taskUtils';

const categoryLabels = {
  study: 'Study',
  personal: 'Personal',
  other: 'Other',
};

export default function TaskCategoriesChart({ categoryBreakdown }) {
  const chartData = categoryBreakdown.map((item) => ({
    name: categoryLabels[item.category],
    value: item.count,
    percent: item.percent,
    fill: CATEGORY_COLORS[item.category],
  }));

  return (
    <Card title="Task Categories">
      <div className="flex items-center gap-4">
        <div className="w-28 h-28 flex-shrink-0">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={chartData}
                cx="50%"
                cy="50%"
                innerRadius={28}
                outerRadius={48}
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
          {chartData.map((item) => (
            <li key={item.name} className="flex items-center justify-between text-xs">
              <span className="flex items-center gap-2 text-slate-400">
                <span
                  className="w-2 h-2 rounded-full"
                  style={{ backgroundColor: item.fill }}
                />
                {item.name} ({item.value})
              </span>
              <span className="text-white font-medium">{item.percent}%</span>
            </li>
          ))}
        </ul>
      </div>
    </Card>
  );
}
