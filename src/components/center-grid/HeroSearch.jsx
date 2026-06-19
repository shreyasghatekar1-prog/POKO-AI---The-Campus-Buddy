import { useState } from 'react';
import { ArrowUp, Bot } from 'lucide-react';
import { navigateToChat } from '../../utils/chatPrompt';

export default function HeroSearch({ hero, onNavigate }) {
  const [query, setQuery] = useState('');

  const submit = (text) => {
    const trimmed = (text ?? query).trim();
    if (!trimmed) return;
    navigateToChat(onNavigate, trimmed);
    setQuery('');
  };

<<<<<<< Updated upstream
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

=======
>>>>>>> Stashed changes
  return (
    <div className="bg-[#0d1222] border border-indigo-950/40 rounded-2xl sm:rounded-3xl p-5 sm:p-8 relative overflow-hidden">
      <div className="hidden sm:block absolute right-4 lg:right-6 top-1/2 -translate-y-1/2 pointer-events-none">
        <div className="w-20 h-20 lg:w-28 lg:h-28 rounded-full bg-gradient-to-br from-[#6366f1]/40 to-[#5b21b6]/60 flex items-center justify-center border border-indigo-500/30 shadow-lg shadow-indigo-900/40">
          <Bot className="w-10 h-10 lg:w-14 lg:h-14 text-white/90" strokeWidth={1.5} />
        </div>
      </div>

      <div className="relative z-10 max-w-2xl pr-0 sm:pr-24">
        <h2 className="text-xl sm:text-2xl font-bold text-white mb-2">{hero.title}</h2>
        <p className="text-slate-400 text-sm mb-6">{hero.subtitle}</p>

        <form
          className="flex items-center gap-2 mb-4"
          onSubmit={(e) => {
            e.preventDefault();
            submit();
          }}
        >
          <input
            type="text"
            placeholder={hero.placeholder}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
<<<<<<< Updated upstream
            onKeyDown={handleKeyDown}
            className="flex-1 bg-[#0c0f1d] border border-slate-800/60 rounded-2xl px-5 py-3.5 text-sm text-white placeholder:text-slate-500 outline-none focus:border-indigo-500/50"
          />
          <button
            type="button"
            onClick={handleSearch}
=======
            className="flex-1 bg-[#0c0f1d] border border-slate-800/60 rounded-2xl px-5 py-3.5 text-sm text-white placeholder:text-slate-500 outline-none focus:border-indigo-500/50"
          />
          <button
            type="submit"
>>>>>>> Stashed changes
            className="w-11 h-11 rounded-full bg-[#5b21b6] hover:bg-[#6d28d9] flex items-center justify-center flex-shrink-0 transition-colors"
          >
            <ArrowUp className="w-5 h-5 text-white" />
          </button>
        </form>

        <div className="flex flex-wrap gap-2">
          {hero.pills.map((pill) => (
            <button
              key={pill}
              type="button"
<<<<<<< Updated upstream
              onClick={() => onSearch?.(pill)}
=======
              onClick={() => submit(pill)}
>>>>>>> Stashed changes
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
