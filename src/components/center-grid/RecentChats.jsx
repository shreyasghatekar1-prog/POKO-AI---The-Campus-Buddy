import { MessageSquare } from 'lucide-react';
import Card from '../ui/Card';

export default function RecentChats({ chats }) {
  return (
    <Card title="Recent Chats" className="h-full">
      <ul className="space-y-4">
        {chats.map((chat) => (
          <li key={chat.title} className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-lg bg-[#6366f1]/15 flex items-center justify-center flex-shrink-0 mt-0.5">
              <MessageSquare className="w-4 h-4 text-[#a855f7]" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm text-white truncate">{chat.title}</p>
              <p className="text-xs text-slate-500 mt-0.5">{chat.relativeTime}</p>
            </div>
          </li>
        ))}
      </ul>
    </Card>
  );
}
