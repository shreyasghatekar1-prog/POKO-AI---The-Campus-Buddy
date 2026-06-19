import { ChevronLeft, Menu } from 'lucide-react';

export default function MobileTopBar({ title, onMenuClick, onBack, backLabel = 'Back' }) {
  return (
    <header className="lg:hidden fixed top-0 left-0 right-0 z-30 flex items-center gap-2 px-3 py-3 bg-[#070913]/95 border-b border-slate-900/80 backdrop-blur-md">
      {onBack ? (
        <button
          type="button"
          onClick={onBack}
          className="flex items-center gap-1 p-2 -ml-1 rounded-lg text-slate-300 hover:text-white hover:bg-white/5"
          aria-label={backLabel}
        >
          <ChevronLeft className="w-5 h-5" />
          <span className="text-sm">{backLabel}</span>
        </button>
      ) : (
        <button
          type="button"
          onClick={onMenuClick}
          className="p-2 -ml-1 rounded-lg text-slate-300 hover:text-white hover:bg-white/5"
          aria-label="Open menu"
        >
          <Menu className="w-5 h-5" />
        </button>
      )}
      <span className="font-semibold text-white truncate flex-1 text-sm sm:text-base">{title}</span>
    </header>
  );
}
