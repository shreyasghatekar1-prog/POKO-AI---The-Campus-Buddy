import Card from '../ui/Card';
import ProgressBar from '../ui/ProgressBar';

export default function ContinueLearning({ courses }) {
  return (
    <Card title="Continue Learning" className="h-full">
      <ul className="space-y-5">
        {courses.map((course) => (
          <li key={course.name}>
            <div className="flex items-center justify-between mb-1.5">
              <p className="text-sm font-medium text-white">{course.name}</p>
              <span className="text-xs text-[#a855f7] font-medium">{course.percent}%</span>
            </div>
            <p className="text-xs text-slate-500 mb-2">{course.topic}</p>
            <ProgressBar percent={course.percent} />
          </li>
        ))}
      </ul>
    </Card>
  );
}
