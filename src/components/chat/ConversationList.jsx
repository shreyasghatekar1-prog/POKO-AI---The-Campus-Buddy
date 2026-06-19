import { Bookmark, ChevronDown } from 'lucide-react';

function ConversationItem({ conversation, isActive, onSelect }) {
  return (
    <button
      type="button"
      onClick={() => onSelect?.(conversation.id)}
      className={`w-full text-left px-3 py-2.5 rounded-xl transition-colors group ${
        isActive
          ? 'bg-[#6366f1]/15 border border-indigo-500/20'
          : 'hover:bg-white/5 border border-transparent'
      }`}
    >
      <div className="flex items-start justify-between gap-2">
        <p
          className={`text-sm truncate flex-1 ${
            isActive ? 'text-white font-medium' : 'text-slate-300'
          }`}
        >
          {conversation.title}
        </p>
        <div className="flex items-center gap-1 flex-shrink-0 mt-1">
          {conversation.bookmarked && (
            <Bookmark className="w-3 h-3 text-amber-400 fill-amber-400" />
          )}
          {isActive && (
            <span className="w-1.5 h-1.5 rounded-full bg-[#a855f7]" />
          )}
        </div>
      </div>
      <p className="text-[11px] text-slate-500 mt-0.5">{conversation.timestamp}</p>
    </button>
  );
}

function ConversationSection({ title, conversations, activeId, onSelect }) {
  if (!conversations?.length) return null;

  return (
    <div className="mb-3">
      <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-600 px-3 mb-1.5">
        {title}
      </p>
      <ul className="space-y-0.5">
        {conversations.map((convo) => (
          <li key={convo.id}>
            <ConversationItem
              conversation={convo}
              isActive={convo.id === activeId}
              onSelect={onSelect}
            />
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function ConversationList({
  recentConversations,
  activeConversationId,
  onSelect,
  showMore = true,
}) {
  const isEmpty =
    !recentConversations ||
    Object.values(recentConversations).every((list) => !list?.length);

  return (
    <div className="flex flex-col min-h-0 flex-1">
      <div className="flex-1 overflow-y-auto min-h-0 pr-1">
        {isEmpty ? (
          <p className="text-xs text-slate-500 px-3 py-4 text-center">No conversations found</p>
        ) : (
          <>
            <ConversationSection
              title="Today"
              conversations={recentConversations.today}
              activeId={activeConversationId}
              onSelect={onSelect}
            />
            <ConversationSection
              title="Yesterday"
              conversations={recentConversations.yesterday}
              activeId={activeConversationId}
              onSelect={onSelect}
            />
            <ConversationSection
              title="Earlier"
              conversations={recentConversations.earlier}
              activeId={activeConversationId}
              onSelect={onSelect}
            />
          </>
        )}
      </div>
      {showMore && !isEmpty && (
        <button
          type="button"
          className="flex items-center justify-center gap-1 w-full py-2 text-xs text-slate-500 hover:text-slate-300 transition-colors mt-1"
        >
          Show more
          <ChevronDown className="w-3.5 h-3.5" />
        </button>
      )}
    </div>
  );
}
