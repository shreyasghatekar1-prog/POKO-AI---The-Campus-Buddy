import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  XAxis,
  YAxis,
} from 'recharts';
import Card from '../ui/Card';

const PIE_COLORS = ['#6366f1', '#8b5cf6', '#a855f7', '#475569'];

export default function StudyOverview({ data }) {
  const { distribution, weeklyHours, preferredTime, highlights } = data;

  return (
    <Card title="Your Study Overview" className="!p-6">
      <div className="grid grid-cols-3 gap-6">
        {/* Donut chart */}
        <div>
          <p className="text-xs text-slate-500 mb-3 text-center">Study Distribution</p>
          <ResponsiveContainer width="100%" height={160}>
            <PieChart>
              <Pie
                data={distribution}
                cx="50%"
                cy="50%"
                innerRadius={48}
                outerRadius={72}
                paddingAngle={2}
                dataKey="value"
                isAnimationActive={false}
              >
                {distribution.map((entry, index) => (
                  <Cell key={entry.name} fill={PIE_COLORS[index % PIE_COLORS.length]} stroke="none" />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
          <ul className="space-y-1.5 mt-2">
            {distribution.map((item, index) => (
              <li key={item.name} className="flex items-center justify-between text-xs">
                <span className="flex items-center gap-2 text-slate-400">
                  <span
                    className="w-2 h-2 rounded-full"
                    style={{ backgroundColor: PIE_COLORS[index] }}
                  />
                  {item.name}
                </span>
                <span className="text-white font-medium">{item.value}%</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Weekly bar chart */}
        <div>
          <p className="text-xs text-slate-500 mb-1">Most Active Day</p>
          <p className="text-sm font-semibold text-white mb-1">
            {highlights.mostActiveDay}, {highlights.mostActiveHours}
          </p>
          <ResponsiveContainer width="100%" height={140}>
            <BarChart data={weeklyHours} margin={{ top: 8, right: 4, left: -20, bottom: 0 }}>
              <XAxis
                dataKey="day"
                axisLine={false}
                tickLine={false}
                tick={{ fill: '#64748b', fontSize: 10 }}
              />
              <YAxis hide />
              <Bar
                dataKey="hours"
                fill="#6366f1"
                radius={[6, 6, 0, 0]}
                isAnimationActive={false}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Preferred study time area chart */}
        <div>
          <p className="text-xs text-slate-500 mb-1">Preferred Study Time</p>
          <p className="text-sm font-semibold text-white mb-2">{highlights.preferredWindow}</p>
          <ResponsiveContainer width="100%" height={140}>
            <AreaChart data={preferredTime} margin={{ top: 8, right: 4, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="studyTimeFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#a855f7" stopOpacity={0.4} />
                  <stop offset="100%" stopColor="#6366f1" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis
                dataKey="hour"
                axisLine={false}
                tickLine={false}
                tick={{ fill: '#64748b', fontSize: 9 }}
                interval={3}
              />
              <YAxis hide />
              <Area
                type="monotone"
                dataKey="activity"
                stroke="#a855f7"
                strokeWidth={2}
                fill="url(#studyTimeFill)"
                isAnimationActive={false}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </Card>
  );
}
