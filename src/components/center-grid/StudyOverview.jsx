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
const TABS = [
  { id: 'distribution', label: 'Distribution' },
  { id: 'weekly', label: 'Weekly' },
  { id: 'preferred', label: 'Study time' },
];

export default function StudyOverview({ data, onTabChange, onSubjectFocus }) {
  const { distribution, weeklyHours, preferredTime, highlights, activeTab, focusedSubject } =
    data;
  const tab = activeTab ?? 'distribution';

  return (
    <Card title="Your Study Overview" className="!p-6">
      <div className="flex flex-wrap gap-2 mb-4">
        {TABS.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => onTabChange?.(t.id)}
            className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
              tab === t.id
                ? 'bg-[#5b21b6] text-white'
                : 'bg-[#0c0f1d] text-slate-400 border border-slate-800/60 hover:text-white'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {tab === 'distribution' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <p className="text-xs text-slate-500 mb-3 text-center">Study Distribution</p>
            <div className="pointer-events-none">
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
                      <Cell
                        key={entry.name}
                        fill={PIE_COLORS[index % PIE_COLORS.length]}
                        stroke="none"
                      />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
          <ul className="space-y-1.5">
            {distribution.map((item, index) => (
              <li key={item.name}>
                <button
                  type="button"
                  onClick={() => onSubjectFocus?.(item.name)}
                  className={`w-full flex items-center justify-between text-xs rounded-lg px-2 py-1.5 transition-colors ${
                    focusedSubject === item.name
                      ? 'bg-indigo-500/20 text-white'
                      : 'text-slate-400 hover:bg-white/5'
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <span
                      className="w-2 h-2 rounded-full"
                      style={{ backgroundColor: PIE_COLORS[index] }}
                    />
                    {item.name}
                  </span>
                  <span className="text-white font-medium">{item.value}%</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}

      {tab === 'weekly' && (
        <div>
          <p className="text-xs text-slate-500 mb-1">Most Active Day</p>
          <p className="text-sm font-semibold text-white mb-3">
            {highlights.mostActiveDay}, {highlights.mostActiveHours}
          </p>
          <div className="pointer-events-none">
            <ResponsiveContainer width="100%" height={180}>
              <BarChart data={weeklyHours} margin={{ top: 8, right: 4, left: -20, bottom: 0 }}>
                <XAxis
                  dataKey="day"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: '#64748b', fontSize: 10 }}
                />
                <YAxis hide />
                <Bar dataKey="hours" fill="#6366f1" radius={[6, 6, 0, 0]} isAnimationActive={false} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}

      {tab === 'preferred' && (
        <div>
          <p className="text-xs text-slate-500 mb-1">Preferred Study Time</p>
          <p className="text-sm font-semibold text-white mb-3">{highlights.preferredWindow}</p>
          <div className="pointer-events-none">
            <ResponsiveContainer width="100%" height={180}>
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
      )}

      {focusedSubject && (
        <p className="text-xs text-indigo-300 mt-4">Focused subject: {focusedSubject}</p>
      )}
    </Card>
  );
}
