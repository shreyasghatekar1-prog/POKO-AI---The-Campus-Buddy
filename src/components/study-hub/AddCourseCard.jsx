import { Plus } from 'lucide-react';

export default function AddCourseCard() {
  return (
    <div className="border-2 border-dashed border-slate-700/60 rounded-2xl p-5 flex flex-col items-center justify-center min-h-[200px] hover:border-indigo-500/40 transition-colors group">
      <div className="w-14 h-14 rounded-full bg-[#4f46e5]/20 border border-indigo-500/30 flex items-center justify-center mb-3 group-hover:bg-[#4f46e5]/30 transition-colors">
        <Plus className="w-7 h-7 text-[#a855f7]" />
      </div>
      <p className="text-sm font-semibold text-white mb-1">Add New Course</p>
      <p className="text-xs text-slate-500 text-center mb-4 px-2">
        Expand your curriculum with a new subject
      </p>
      <button
        type="button"
        className="text-sm text-[#a855f7] hover:text-[#c084fc] font-medium transition-colors"
      >
        Add Course
      </button>
    </div>
  );
}
