import Card from '../ui/Card';
import ProgressBar from '../ui/ProgressBar';

export default function ContinueLearning({ courses, onAdvance, advancingId }) {
  return (
    <Card title="Continue Learning" className="h-full">

      <p className="text-[10px] text-slate-600 -mt-2 mb-3">Click a course to +5% progress</p>
      <ul className="space-y-5">
        {courses.map((course) => (
          <li key={course.id ?? course.name}>
            <button
              type="button"
              onClick={() => onAdvance?.(course.id)}
              disabled={advancingId === course.id || course.percent >= 100}
              className="w-full text-left disabled:opacity-60 rounded-lg p-1 -m-1 hover:bg-white/5 transition-colors"
            >
              <div className="flex items-center justify-between mb-1.5">
                <p className="text-sm font-medium text-white">{course.name}</p>
                <span className="text-xs text-[#a855f7] font-medium">
                  {advancingId === course.id ? '...' : `${course.percent}%`}
                </span>
              </div>
              <p className="text-xs text-slate-500 mb-2">{course.topic}</p>
              <ProgressBar percent={course.percent} />
            </button>
          </li>
        ))}
      </ul>

    </Card>
  );
}
