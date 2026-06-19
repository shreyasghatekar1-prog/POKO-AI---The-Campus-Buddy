import { Bookmark, MoreHorizontal, Pencil, Trash2 } from 'lucide-react';

export default function ChatHeader({
  title,
  bookmarked = false,
  onRename,
  onBookmark,
  onDelete,
}) {
  return (
    <div className="flex items-center justify-between gap-4 pb-6 border-b border-slate-800/40 flex-shrink-0">
      <div className="flex items-center gap-2 min-w-0">
        <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-white truncate">{title}</h1>
        <button
          type="button"
          onClick={onRename}
          className="p-1.5 rounded-lg text-slate-500 hover:text-white hover:bg-white/5 transition-colors flex-shrink-0"
          aria-label="Edit title"
        >
          <Pencil className="w-4 h-4" />
        </button>
      </div>
      <div className="flex items-center gap-1 flex-shrink-0">
        <button
          type="button"
          onClick={onBookmark}
          className={`p-2.5 rounded-xl transition-colors ${
            bookmarked
              ? 'text-amber-400 bg-amber-500/10'
              : 'text-slate-400 hover:text-white hover:bg-white/5'
          }`}
          aria-label="Bookmark"
        >
          <Bookmark className={`w-4 h-4 ${bookmarked ? 'fill-current' : ''}`} />
        </button>
        <button
          type="button"
          onClick={onDelete}
          className="p-2.5 rounded-xl text-slate-400 hover:text-red-400 hover:bg-red-500/10 transition-colors"
          aria-label="Delete conversation"
        >
          <Trash2 className="w-4 h-4" />
        </button>
        <button
          type="button"
          onClick={onRename}
          className="p-2.5 rounded-xl text-slate-400 hover:text-white hover:bg-white/5 transition-colors lg:hidden"
          aria-label="More options"
        >
          <MoreHorizontal className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
