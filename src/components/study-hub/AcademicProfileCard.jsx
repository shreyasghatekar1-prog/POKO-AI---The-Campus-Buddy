import { SlidersHorizontal, Zap } from 'lucide-react';
import ProfileSelect from './ProfileSelect';

export default function AcademicProfileCard({ profile }) {
  return (
    <div className="col-span-2 xl:col-span-3 bg-[#0d1222]/60 border border-slate-800/60 rounded-2xl p-6">
      <div className="flex items-center justify-between gap-4 mb-6">
        <h2 className="text-lg font-semibold text-white">My Academic Profile</h2>
        <button
          type="button"
          className="flex items-center gap-2 px-4 py-2 rounded-xl border border-slate-700/60 text-sm text-slate-300 hover:text-white hover:border-indigo-500/40 transition-colors flex-shrink-0"
        >
          <SlidersHorizontal className="w-4 h-4" />
          Customize Curriculum
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <ProfileSelect label="Branch" value={profile.branch} accent />
        <ProfileSelect label="Semester" value={profile.semester} />
        <ProfileSelect label="University" value={profile.university} />
        <ProfileSelect label="Academic Year" value={profile.academicYear} />
      </div>

      <div className="bg-[#1c1d3a]/40 border border-indigo-500/10 rounded-xl p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mt-4">
        <div className="flex items-start gap-3 flex-1 min-w-0">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#6366f1] to-[#a855f7] flex items-center justify-center flex-shrink-0">
            <Zap className="w-5 h-5 text-white" />
          </div>
          <p className="text-sm text-slate-400 leading-relaxed">
            You&apos;re in control! Add, remove or reorder subjects. Customize your
            curriculum to match your academic goals.
          </p>
        </div>
        <button
          type="button"
          className="px-5 py-2.5 rounded-xl bg-[#4f46e5] hover:bg-[#4338ca] text-white text-sm font-medium transition-colors flex-shrink-0"
        >
          Manage Subjects
        </button>
      </div>
    </div>
  );
}
