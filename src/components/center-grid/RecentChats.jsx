import { MessageSquare } from 'lucide-react';
import Card from '../ui/Card';
import { navigateToChat } from '../../utils/chatPrompt';

<<<<<<< Updated upstream
export default function RecentChats({ chats, onChatClick }) {
  return (
    <Card title="Recent Chats" className="h-full">
      {chats.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-8 text-center text-slate-500">
          <p className="text-sm">No recent chats.</p>
          <p className="text-xs text-slate-600 mt-1">Start a conversation with Poko AI.</p>
        </div>
      ) : (
        <ul className="space-y-4">
          {chats.map((chat) => (
            <li key={chat.id || chat.title}>
              <button
                type="button"
                onClick={() => onChatClick?.(chat.id)}
                className="w-full text-left flex items-start gap-3 p-1 rounded-lg hover:bg-white/5 transition-colors focus:outline-none"
              >
                <div className="w-8 h-8 rounded-lg bg-[#6366f1]/15 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <MessageSquare className="w-4 h-4 text-[#a855f7]" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-white truncate">{chat.title}</p>
                  <p className="text-xs text-slate-500 mt-0.5">{chat.relativeTime}</p>
                </div>
              </button>
            </li>
          ))}
        </ul>
      )}
=======
export default function RecentChats({ chats, onNavigate }) {
  return (
    <Card title="Recent Chats" className="h-full">
      <p className="text-[10px] text-slate-600 -mt-2 mb-3">Click to open in Chat with AI</p>
      <ul className="space-y-4">
        {chats.map((chat) => (
          <li key={chat.id ?? chat.title}>
            <button
              type="button"
              onClick={() => navigateToChat(onNavigate, chat.title.replace('...', ''))}
              className="w-full flex items-start gap-3 text-left hover:opacity-90 transition-opacity rounded-lg p-1 -m-1 hover:bg-white/5"
            >
              <div className="w-8 h-8 rounded-lg bg-[#6366f1]/15 flex items-center justify-center flex-shrink-0 mt-0.5">
                <MessageSquare className="w-4 h-4 text-[#a855f7]" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm text-white truncate">{chat.title}</p>
                <p className="text-xs text-slate-500 mt-0.5">{chat.relativeTime}</p>
              </div>
            </button>
          </li>
        ))}
      </ul>
>>>>>>> Stashed changes
    </Card>
  );
}
