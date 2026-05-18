import { ArrowUpDown, Plus } from 'lucide-react';
import CourseCard from './CourseCard';
import AddCourseCard from './AddCourseCard';

export default function CoursesSection({ courses }) {
  return (
    <section className="mb-8">
      <div className="flex items-center justify-between gap-4 mb-4">
        <h2 className="text-lg font-semibold text-white">
          {`My Courses (${courses.length})`}
        </h2>
        <div className="flex items-center gap-2">
          <button
            type="button"
            className="flex items-center gap-2 px-4 py-2 rounded-xl border border-slate-700/60 text-sm text-slate-300 hover:text-white hover:border-indigo-500/40 transition-colors"
          >
            <ArrowUpDown className="w-4 h-4" />
            Reorder
          </button>
          <button
            type="button"
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-[#4f46e5] hover:bg-[#4338ca] text-white text-sm font-medium transition-colors"
          >
            <Plus className="w-4 h-4" />
            Add Course
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">
        {courses.map((course) => (
          <CourseCard key={course.id} course={course} />
        ))}
        <AddCourseCard />
      </div>
    </section>
  );
}
