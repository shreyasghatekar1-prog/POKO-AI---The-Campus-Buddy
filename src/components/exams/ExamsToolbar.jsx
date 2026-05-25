import { Plus } from 'lucide-react';

const TABS = ['Overview', 'Exams', 'Quizzes', 'Lab Exams', 'Viva', 'Review'];

export default function ExamsToolbar({ activeTab, onTabChange, onAddClick }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
      <div className="flex flex-wrap items-center gap-2">
        {TABS.map((tab) => (
          <button
            key={tab}
            type="button"
            onClick={() => onTabChange(tab)}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-colors ${
              activeTab === tab
                ? 'bg-[#4f46e5] text-white'
                : 'bg-[#0d1222] text-slate-400 border border-slate-800/60 hover:text-white'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>
      <button
        type="button"
        onClick={onAddClick}
        className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#4f46e5] hover:bg-[#4338ca] text-white text-sm font-medium transition-colors"
      >
        <Plus className="w-4 h-4" />
        Add Assessment
      </button>
    </div>
  );
}
