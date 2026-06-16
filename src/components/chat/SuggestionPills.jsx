import { RotateCcw } from 'lucide-react';

export default function SuggestionPills({ suggestions, onPillClick }) {
  if (!suggestions || suggestions.length === 0) return null;

  return (
    <div className="flex items-center gap-2 flex-wrap py-3 flex-shrink-0">
      {suggestions.map((pill) => (
        <button
          key={pill}
          type="button"
          onClick={() => onPillClick && onPillClick(pill)}
          className="px-3.5 py-2 rounded-full text-xs text-slate-300 bg-[#0d1222] border border-slate-800/60 hover:border-indigo-500/40 hover:text-white transition-colors whitespace-nowrap"
        >
          {pill}
        </button>
      ))}
      <button
        type="button"
        className="ml-auto w-9 h-9 rounded-full bg-[#0d1222] border border-slate-800/60 flex items-center justify-center text-slate-400 hover:text-white hover:border-indigo-500/40 transition-colors flex-shrink-0"
        aria-label="Refresh suggestions"
      >
        <RotateCcw className="w-4 h-4" />
      </button>
    </div>
  );
}
