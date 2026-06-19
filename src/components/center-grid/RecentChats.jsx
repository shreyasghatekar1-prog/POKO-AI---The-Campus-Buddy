import { MessageSquare } from 'lucide-react';
import Card from '../ui/Card';
import { navigateToChat } from '../../utils/chatPrompt';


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

    </Card>
  );
}
