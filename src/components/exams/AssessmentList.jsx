import { ArrowRight } from 'lucide-react';
import AssessmentRow from './AssessmentRow';

export default function AssessmentList({ assessments, onDelete }) {
  return (
    <div className="bg-[#0d1222]/40 border border-slate-800/60 rounded-2xl p-6">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <h2 className="text-lg font-semibold text-white">Upcoming Assessments</h2>
        <div className="flex flex-wrap items-center gap-2">
          <select className="px-3 py-2 rounded-xl bg-[#0c0f1d] border border-slate-800/60 text-xs text-slate-300 outline-none">
            <option>All Types</option>
            <option>Theory Exam</option>
            <option>Lab Exam</option>
            <option>Viva</option>
            <option>Quiz</option>
          </select>
          <select className="px-3 py-2 rounded-xl bg-[#0c0f1d] border border-slate-800/60 text-xs text-slate-300 outline-none">
            <option>All Subjects</option>
          </select>
          <select className="px-3 py-2 rounded-xl bg-[#0c0f1d] border border-slate-800/60 text-xs text-slate-300 outline-none">
            <option>Sort by: Date</option>
          </select>
        </div>
      </div>

      <div className="space-y-3">
        {assessments.length === 0 ? (
          <p className="text-sm text-slate-500 py-8 text-center">No assessments in this view.</p>
        ) : (
          assessments.map((a) => <AssessmentRow key={a.id} assessment={a} onDelete={onDelete} />)
        )}
      </div>

      <button
        type="button"
        className="flex items-center gap-1 text-sm text-[#a855f7] hover:text-[#c084fc] mt-4 transition-colors"
      >
        View All Assessments
        <ArrowRight className="w-4 h-4" />
      </button>
    </div>
  );
}
