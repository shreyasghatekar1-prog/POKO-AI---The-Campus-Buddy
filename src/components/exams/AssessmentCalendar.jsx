import Card from '../ui/Card';
import { TYPE_STYLES, getCalendarMarkers } from './examUtils';

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const LEGEND_TYPES = ['Theory Exam', 'Lab Exam', 'Viva', 'Quiz'];

export default function AssessmentCalendar({ assessments, month, year }) {
  const markers = getCalendarMarkers(assessments, month);

  const monthMap = {
    january: 0, february: 1, march: 2, april: 3, may: 4, june: 5,
    july: 6, august: 7, september: 8, october: 9, november: 10, december: 11
  };
  const monthIdx = monthMap[month?.toLowerCase()] ?? new Date().getMonth();
  const yearVal = year ?? new Date().getFullYear();

  const firstDayOffset = new Date(yearVal, monthIdx, 1).getDay();
  const daysInMonth = new Date(yearVal, monthIdx + 1, 0).getDate();

  const cells = [];
  for (let i = 0; i < firstDayOffset; i += 1) cells.push(null);
  for (let d = 1; d <= daysInMonth; d += 1) {
    cells.push({ day: d, type: markers[d] ?? null });
  }

  return (
    <Card title="Assessment Calendar">
      <p className="text-sm font-medium text-white mb-3">
        {month} {year}
      </p>
      <div className="grid grid-cols-7 gap-1 mb-3">
        {WEEKDAYS.map((d) => (
          <span key={d} className="text-[10px] text-slate-600 text-center py-1 font-medium">
            {d}
          </span>
        ))}
        {cells.map((cell, i) =>
          cell ? (
            <div
              key={i}
              className={`aspect-square rounded-lg flex flex-col items-center justify-center text-[10px] font-medium relative ${
                cell.type
                  ? 'bg-[#0c0f1d] border border-slate-800/60'
                  : 'text-slate-500'
              }`}
            >
              <span className={cell.type ? 'text-white' : ''}>{cell.day}</span>
              {cell.type && (
                <span
                  className={`absolute bottom-0.5 w-1.5 h-1.5 rounded-full ${TYPE_STYLES[cell.type]?.dot}`}
                />
              )}
            </div>
          ) : (
            <div key={i} />
          )
        )}
      </div>
      <div className="flex flex-wrap gap-3 pt-3 border-t border-slate-800/40">
        {LEGEND_TYPES.map((type) => (
          <span key={type} className="flex items-center gap-1.5 text-[10px] text-slate-500">
            <span className={`w-2 h-2 rounded-full ${TYPE_STYLES[type].dot}`} />
            {type}
          </span>
        ))}
      </div>
    </Card>
  );
}
