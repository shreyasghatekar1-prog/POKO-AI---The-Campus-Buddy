import { Bot } from 'lucide-react';

export default function SidebarLogo({ className = '' }) {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#6366f1] to-[#5b21b6] flex items-center justify-center flex-shrink-0">
        <Bot className="w-5 h-5 text-white" />
      </div>
      <div>
        <p className="text-white font-bold text-sm leading-tight">Poko AI</p>
        <p className="text-slate-500 text-[11px]">Your AI Study Companion</p>
      </div>
    </div>
  );
}
