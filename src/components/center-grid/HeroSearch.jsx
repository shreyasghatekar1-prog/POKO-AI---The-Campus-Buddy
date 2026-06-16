import { useState } from 'react';
import { ArrowUp, Bot } from 'lucide-react';

export default function HeroSearch({ hero, onSearch }) {
  const [query, setQuery] = useState('');

  const handleSearch = () => {
    if (query.trim()) {
      onSearch?.(query);
      setQuery('');
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  return (
    <div className="bg-[#0d1222] border border-indigo-950/40 rounded-3xl p-8 relative overflow-hidden">
      <div className="absolute right-6 top-1/2 -translate-y-1/2 pointer-events-none">
        <div className="w-28 h-28 rounded-full bg-gradient-to-br from-[#6366f1]/40 to-[#5b21b6]/60 flex items-center justify-center border border-indigo-500/30 shadow-lg shadow-indigo-900/40">
          <Bot className="w-14 h-14 text-white/90" strokeWidth={1.5} />
        </div>
      </div>

      <div className="relative z-10 max-w-2xl">
        <h2 className="text-2xl font-bold text-white mb-2">{hero.title}</h2>
        <p className="text-slate-400 text-sm mb-6">{hero.subtitle}</p>

        <div className="flex items-center gap-2 mb-4">
          <input
            type="text"
            placeholder={hero.placeholder}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={handleKeyDown}
            className="flex-1 bg-[#0c0f1d] border border-slate-800/60 rounded-2xl px-5 py-3.5 text-sm text-white placeholder:text-slate-500 outline-none focus:border-indigo-500/50"
          />
          <button
            type="button"
            onClick={handleSearch}
            className="w-11 h-11 rounded-full bg-[#5b21b6] hover:bg-[#6d28d9] flex items-center justify-center flex-shrink-0 transition-colors"
          >
            <ArrowUp className="w-5 h-5 text-white" />
          </button>
        </div>

        <div className="flex flex-wrap gap-2">
          {hero.pills.map((pill) => (
            <button
              key={pill}
              type="button"
              onClick={() => onSearch?.(pill)}
              className="px-3 py-1.5 rounded-full text-xs text-slate-300 bg-[#0c0f1d] border border-slate-800/60 hover:border-indigo-500/40 hover:text-white transition-colors"
            >
              {pill}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
