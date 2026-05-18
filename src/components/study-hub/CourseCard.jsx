import { MoreVertical } from 'lucide-react';
import ProgressBar from '../ui/ProgressBar';
import { courseIconMap } from './courseIcons';

export default function CourseCard({ course }) {
  const iconConfig = courseIconMap[course.iconType];
  const { Icon } = iconConfig ?? courseIconMap.code;

  return (
    <div className="bg-[#0d1222]/60 border border-slate-800/60 rounded-2xl p-5 hover:border-slate-700/80 transition-colors">
      <div className="flex items-start justify-between gap-2 mb-4">
        <div className="flex items-start gap-3 min-w-0">
          <div
            className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 border ${iconConfig.bg} ${iconConfig.border}`}
          >
            <Icon className={`w-5 h-5 ${iconConfig.text}`} />
          </div>
          <div className="min-w-0">
            <p className="text-sm font-semibold text-white truncate">{course.title}</p>
            <p className="text-xs text-slate-500 mt-0.5">{course.code}</p>
          </div>
        </div>
        <button
          type="button"
          className="p-1 text-slate-500 hover:text-white transition-colors flex-shrink-0"
          aria-label="Course options"
        >
          <MoreVertical className="w-4 h-4" />
        </button>
      </div>

      <div className="flex items-center gap-3 mb-4">
        <ProgressBar percent={course.progressPercent} className="flex-1" />
        <span className="text-xs font-medium text-[#a855f7] flex-shrink-0">
          {course.progressPercent}%
        </span>
      </div>

      <div className="grid grid-cols-3 gap-2 pt-3 border-t border-slate-800/40">
        <div className="text-center">
          <p className="text-sm font-semibold text-white">{course.counts.topics}</p>
          <p className="text-[10px] text-slate-500 mt-0.5">Topics</p>
        </div>
        <div className="text-center">
          <p className="text-sm font-semibold text-white">{course.counts.notes}</p>
          <p className="text-[10px] text-slate-500 mt-0.5">Notes</p>
        </div>
        <div className="text-center">
          <p className="text-sm font-semibold text-white">{course.counts.quizzes}</p>
          <p className="text-[10px] text-slate-500 mt-0.5">Quizzes</p>
        </div>
      </div>
    </div>
  );
}
