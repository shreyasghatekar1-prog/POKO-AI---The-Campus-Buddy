import { useState } from 'react';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  ResponsiveContainer,
} from 'recharts';
import Card from '../ui/Card';

const DAY_LABELS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

const METRIC_ACTIONS = {
  'Study Streak': "Log today's study",
  'Hours Studied': 'Log +0.5 hrs',
  'Topics Covered': 'Log new topic',
  'Quizzes Taken': 'Log quiz done',
};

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
          <Bar dataKey="value" fill={`url(#${gradientId})`} radius={[3, 3, 0, 0]} isAnimationActive={false} />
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

function MetricDetail({ metric, onLogMetric, logging }) {
  return (
    <div className="rounded-2xl bg-[#0d1222] border border-indigo-500/30 p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
      <div>
        <p className="text-sm text-white font-medium">{metric.label} — this week</p>
        <p className="text-xs text-slate-400 mt-1">
          {metric.history.map((v, i) => (
            <span key={DAY_LABELS[i]}>
              {DAY_LABELS[i]}: <span className="text-slate-300">{v}</span>
              {i < metric.history.length - 1 ? ' · ' : ''}
            </span>
          ))}
        </p>
      </div>
      <button
        type="button"
        onClick={() => onLogMetric?.(metric.label)}
        disabled={logging}
        className="px-4 py-2 rounded-xl bg-[#5b21b6] hover:bg-[#6d28d9] disabled:opacity-50 text-sm font-medium whitespace-nowrap transition-colors"
      >
        {logging ? 'Saving...' : METRIC_ACTIONS[metric.label] ?? 'Log progress'}
      </button>
    </div>
  );
}

function MetricCard({ metric, index, isSelected, onSelect }) {
  return (
    <button
      type="button"
      onClick={() => onSelect(metric.label)}
      aria-pressed={isSelected}
      className={`text-left w-full rounded-2xl transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/60 ${
        isSelected
          ? 'ring-2 ring-indigo-500/50 shadow-lg shadow-indigo-900/20'
          : 'hover:ring-1 hover:ring-slate-700/80'
      }`}
    >
      <Card className="!p-5 h-full cursor-pointer">
        <p className="text-slate-400 text-xs mb-1">{metric.label}</p>
        <p className="text-white text-2xl font-bold mb-0.5">{metric.value}</p>
        <p className="text-slate-500 text-xs mb-3">{metric.subtitle}</p>
        <div className="pointer-events-none">
          <SparklineChart
            data={metric.history}
            chartType={metric.chartType || 'area'}
            gradientId={`spark-${index}`}
          />
        </div>
        <p className="text-[10px] text-slate-600 mt-2">Click for details</p>
      </Card>
    </button>
  );
}

export default function Sparklines({ metrics, onLogMetric, loggingMetric = false }) {
  const [selectedLabel, setSelectedLabel] = useState(metrics[0]?.label ?? null);
  const selectedMetric = metrics.find((m) => m.label === selectedLabel);

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {metrics.map((metric, index) => (
          <MetricCard
            key={metric.label}
            metric={metric}
            index={index}
            isSelected={selectedLabel === metric.label}
            onSelect={(label) => setSelectedLabel((prev) => (prev === label ? null : label))}
          />
        ))}
      </div>
      {selectedMetric && (
        <MetricDetail
          metric={selectedMetric}
          onLogMetric={onLogMetric}
          logging={loggingMetric}
        />
      )}
    </div>
  );
}
