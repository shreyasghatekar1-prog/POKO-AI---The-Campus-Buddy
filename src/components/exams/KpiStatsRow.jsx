import { ArrowUp } from 'lucide-react';
import Card from '../ui/Card';

function KpiCard({ label, value, subtext, subLink, highlight }) {
  return (
    <Card className="!p-5">
      <p className="text-xs text-slate-500 mb-1">{label}</p>
      <p className="text-2xl font-bold text-white">{value}</p>
      {subtext && (
        <p className={`text-xs mt-2 ${highlight ? 'text-emerald-400' : 'text-slate-500'}`}>
          {subtext}
        </p>
      )}
      {subLink && (
        <button type="button" className="text-xs text-[#a855f7] hover:text-[#c084fc] mt-2 transition-colors">
          {subLink}
        </button>
      )}
    </Card>
  );
}

export default function KpiStatsRow({ kpiMetrics, nextAssessment }) {
  const nextLabel = nextAssessment
    ? `Next: ${nextAssessment.title.split('|')[0]?.trim() || nextAssessment.title} | ${nextAssessment.daysLeftText === 'Tomorrow' ? 'Tomorrow' : nextAssessment.daysLeftText}, ${nextAssessment.timeWindow.split(' - ')[0]}`
    : kpiMetrics.upcomingNext;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-6">
      <KpiCard
        label="Upcoming"
        value={kpiMetrics.upcomingCount}
        subtext={nextLabel}
      />
      <KpiCard
        label="Completed"
        value={kpiMetrics.completedCount}
        subtext={kpiMetrics.completedMessage}
        highlight
      />
      <KpiCard
        label="Pending Results"
        value={kpiMetrics.pendingResultsCount}
        subLink="View all"
      />
      <Card className="!p-5">
        <p className="text-xs text-slate-500 mb-1">Average Score</p>
        <p className="text-2xl font-bold text-white">{kpiMetrics.averageScore}%</p>
        <p className="text-xs text-emerald-400 mt-2 flex items-center gap-1">
          <ArrowUp className="w-3 h-3" />
          {kpiMetrics.scoreTrend}
        </p>
      </Card>
    </div>
  );
}
