import { Sparkles } from 'lucide-react';

export default function RecommendedSection({ recommendation }) {
  return (
    <div className="bg-[#0d1222]/60 border border-slate-800/60 rounded-2xl p-6 h-full flex flex-col">
      <div className="flex items-start justify-between gap-2 mb-1">
        <h2 className="text-lg font-semibold text-white">Recommended for You</h2>
        <button
          type="button"
          className="text-sm text-[#a855f7] hover:text-[#c084fc] transition-colors flex-shrink-0"
        >
          View All
        </button>
      </div>
      <p className="text-xs text-slate-500 mb-5">AI suggestions based on your curriculum</p>

      <div className="flex-1 bg-[#0c0f1d]/80 border border-slate-800/40 rounded-xl p-4 flex flex-col sm:flex-row items-start sm:items-center gap-4">
        <div className="w-12 h-12 rounded-xl bg-pink-500/20 border border-pink-500/20 flex items-center justify-center flex-shrink-0">
          <Sparkles className="w-6 h-6 text-pink-400" />
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-semibold text-white mb-2">{recommendation.title}</p>
          <span className="inline-block px-2.5 py-0.5 rounded-full text-[10px] font-medium text-slate-400 bg-slate-800/80 border border-slate-700/60 mb-2">
            {recommendation.tag}
          </span>
          <p className="text-xs text-slate-400 leading-relaxed">{recommendation.description}</p>
        </div>
        <button
          type="button"
          className="px-4 py-2.5 rounded-xl bg-[#4f46e5] hover:bg-[#4338ca] text-white text-sm font-medium transition-colors flex-shrink-0 w-full sm:w-auto"
        >
          Add to Curriculum
        </button>
      </div>
    </div>
  );
}
