import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  ResponsiveContainer,
} from 'recharts';
import Card from '../ui/Card';

function SparklineChart({ data, chartType = 'area', gradientId }) {
  const chartData = data.map((value, index) => ({ index, value }));

  if (chartType === 'bar') {
    return (
      <ResponsiveContainer width="100%" height={56}>
        <BarChart data={chartData} margin={{ top: 4, right: 0, left: 0, bottom: 0 }}>
          <defs>
            <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#a855f7" stopOpacity={0.9} />
              <stop offset="100%" stopColor="#6366f1" stopOpacity={0.4} />
            </linearGradient>
          </defs>
          <Bar
            dataKey="value"
            fill={`url(#${gradientId})`}
            radius={[3, 3, 0, 0]}
            isAnimationActive={false}
          />
        </BarChart>
      </ResponsiveContainer>
    );
  }

  return (
    <ResponsiveContainer width="100%" height={56}>
      <AreaChart data={chartData} margin={{ top: 4, right: 0, left: 0, bottom: 0 }}>
        <defs>
          <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#a855f7" stopOpacity={0.5} />
            <stop offset="100%" stopColor="#6366f1" stopOpacity={0} />
          </linearGradient>
        </defs>
        <Area
          type="monotone"
          dataKey="value"
          stroke="#a855f7"
          strokeWidth={2}
          fill={`url(#${gradientId})`}
          isAnimationActive={false}
        />
      </AreaChart>
    </ResponsiveContainer>
  );
}

function MetricCard({ metric, index }) {
  const displayValue =
    typeof metric.value === 'number' ? metric.value : metric.value;

  return (
    <Card className="!p-5">
      <p className="text-slate-400 text-xs mb-1">{metric.label}</p>
      <p className="text-white text-2xl font-bold mb-0.5">{displayValue}</p>
      <p className="text-slate-500 text-xs mb-3">{metric.subtitle}</p>
      <SparklineChart
        data={metric.history}
        chartType={metric.chartType || 'area'}
        gradientId={`spark-${index}`}
      />
    </Card>
  );
}

export default function Sparklines({ metrics }) {
  return (
    <div className="grid grid-cols-4 gap-4">
      {metrics.map((metric, index) => (
        <MetricCard key={metric.label} metric={metric} index={index} />
      ))}
    </div>
  );
}
