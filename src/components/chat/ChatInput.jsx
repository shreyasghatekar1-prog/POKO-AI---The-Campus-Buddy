import { ArrowUp, Mic, Paperclip } from 'lucide-react';

export default function ChatInput({ placeholder }) {
  return (
    <div className="flex items-center gap-2 bg-[#0d1222] border border-slate-800/60 rounded-2xl px-4 py-3 flex-shrink-0">
      <button
        type="button"
        className="p-1 text-slate-500 hover:text-slate-300 transition-colors"
        aria-label="Attach file"
      >
        <Paperclip className="w-4 h-4" />
      </button>
      <button
        type="button"
        className="p-1 text-slate-500 hover:text-slate-300 transition-colors"
        aria-label="Voice input"
      >
        <Mic className="w-4 h-4" />
      </button>
      <input
        type="text"
        placeholder={placeholder}
        className="flex-1 bg-transparent text-sm text-white placeholder:text-slate-500 outline-none min-w-0"
      />
      <button
        type="button"
        className="w-9 h-9 rounded-full bg-[#5b21b6] hover:bg-[#6d28d9] flex items-center justify-center flex-shrink-0 transition-colors"
        aria-label="Send message"
      >
        <ArrowUp className="w-4 h-4 text-white" />
      </button>
    </div>
  );
}
