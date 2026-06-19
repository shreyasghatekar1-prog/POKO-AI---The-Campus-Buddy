import { CalendarCheck, CheckCircle2, Clock, XCircle } from 'lucide-react';
import Card from '../ui/Card';
import ProgressBar from '../ui/ProgressBar';

const statusConfig = {
  present: {
    label: 'Present',
    Icon: CheckCircle2,
    className: 'text-emerald-400 bg-emerald-500/15 border-emerald-500/20',
  },
  absent: {
    label: 'Absent',
    Icon: XCircle,
    className: 'text-red-400 bg-red-500/15 border-red-500/20',
  },
  upcoming: {
    label: 'Upcoming',
    Icon: Clock,
    className: 'text-amber-400 bg-amber-500/15 border-amber-500/20',
  },
};

function AttendanceBadge({ status }) {
  const config = statusConfig[status] ?? statusConfig.upcoming;
  const { Icon, label, className } = config;

  return (
    <span
      className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-medium border ${className}`}
    >
      <Icon className="w-3 h-3" />
      {label}
    </span>
  );
}

export default function ClassAttendance({
  attendance,
  onCycleStatus,
  updatingClassId = null,
}) {
  const { overallPercent, subtitle, classesThisWeek, classes } = attendance;
  const presentToday = classes.filter((c) => c.status === 'present').length;

  return (
    <Card title="Class Attendance" className="!p-6">
      <p className="text-xs text-slate-500 -mt-2 mb-4">
        Click a class card to cycle status: Upcoming → Present → Absent
      </p>

      <div className="flex flex-col lg:flex-row lg:items-center gap-6 mb-6 pb-6 border-b border-slate-800/40">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#6366f1]/30 to-[#5b21b6]/30 border border-indigo-500/20 flex items-center justify-center flex-shrink-0">
            <CalendarCheck className="w-7 h-7 text-[#a855f7]" />
          </div>
          <div>
            <p className="text-3xl font-bold text-white">{overallPercent}%</p>
            <p className="text-xs text-slate-500 mt-0.5">{subtitle}</p>
          </div>
        </div>
        <div className="flex gap-6 lg:ml-auto">
          <div className="text-center lg:text-left">
            <p className="text-lg font-semibold text-white">
              {classesThisWeek.attended}
              <span className="text-slate-500 font-normal">/{classesThisWeek.total}</span>
            </p>
            <p className="text-xs text-slate-500">Classes this week</p>
          </div>
          <div className="w-px bg-slate-800 hidden lg:block" />
          <div className="text-center lg:text-left">
            <p className="text-lg font-semibold text-emerald-400">{presentToday}</p>
            <p className="text-xs text-slate-500">Present today</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {classes.map((cls) => {
          const isUpdating = updatingClassId === cls.id;

          return (
            <button
              key={cls.id}
              type="button"
              onClick={() => onCycleStatus?.(cls.id)}
              disabled={!onCycleStatus || isUpdating}
              className={`text-left rounded-xl bg-[#0c0f1d]/60 border p-4 transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/50 disabled:opacity-60 ${
                isUpdating
                  ? 'border-indigo-500/40'
                  : 'border-slate-800/50 hover:border-indigo-500/40 hover:bg-[#0c0f1d]'
              }`}
            >
              <div className="flex items-start justify-between gap-2 mb-3">
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-white truncate">{cls.name}</p>
                  <p className="text-xs text-slate-500 mt-0.5">
                    {cls.code} · {cls.schedule}
                  </p>
                </div>
                <AttendanceBadge status={cls.status} />
              </div>
              <div className="flex items-center gap-3 mb-2">
                <ProgressBar percent={cls.percent} className="flex-1" />
                <span className="text-xs font-medium text-[#a855f7] flex-shrink-0">
                  {cls.percent}%
                </span>
              </div>
              <p className="text-[11px] text-slate-500">
                {cls.sessionsAttended} of {cls.sessionsTotal} sessions attended
                {isUpdating && ' · Updating...'}
              </p>
            </button>
          );
        })}
      </div>
    </Card>
  );
}
