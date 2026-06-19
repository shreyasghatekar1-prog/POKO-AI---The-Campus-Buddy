import { ArrowUp, Mic, Paperclip } from 'lucide-react';

<<<<<<< Updated upstream
export default function ChatInput({ placeholder, value, onChange, onSend, disabled }) {
  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      if (onSend && !disabled) onSend();
    }
=======
export default function ChatInput({
  placeholder,
  value,
  onChange,
  onSend,
  onAttachClick,
  uploading = false,
  disabled = false,
}) {
  const handleSubmit = (event) => {
    event.preventDefault();
    const trimmed = value?.trim();
    if (!trimmed || disabled || uploading) return;
    onSend?.(trimmed);
>>>>>>> Stashed changes
  };

  return (
    <div className="flex-shrink-0">
      <form
        onSubmit={handleSubmit}
        className="flex items-center gap-2 bg-[#0d1222] border border-slate-800/60 rounded-2xl px-4 py-3"
      >
<<<<<<< Updated upstream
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
        value={value}
        onChange={onChange}
        onKeyDown={handleKeyDown}
        disabled={disabled}
        className="flex-1 bg-transparent text-sm text-white placeholder:text-slate-500 outline-none min-w-0 disabled:opacity-50"
      />
      <button
        type="button"
        onClick={onSend}
        disabled={disabled}
        className="w-9 h-9 rounded-full bg-[#5b21b6] hover:bg-[#6d28d9] flex items-center justify-center flex-shrink-0 transition-colors disabled:opacity-40"
        aria-label="Send message"
      >
        <ArrowUp className="w-4 h-4 text-white" />
      </button>
=======
        <button
          type="button"
          onClick={onAttachClick}
          className="p-1 text-slate-500 hover:text-indigo-300 transition-colors disabled:opacity-40"
          aria-label="Upload file"
          disabled={disabled || uploading}
          title="Upload a file"
        >
          <Paperclip className={`w-4 h-4 ${uploading ? 'animate-pulse text-indigo-400' : ''}`} />
        </button>
        <button
          type="button"
          className="p-1 text-slate-500 hover:text-slate-300 transition-colors disabled:opacity-40"
          aria-label="Voice input"
          disabled={disabled || uploading}
        >
          <Mic className="w-4 h-4" />
        </button>
        <input
          type="text"
          placeholder={uploading ? 'Uploading file...' : placeholder}
          value={value}
          onChange={(e) => onChange?.(e.target.value)}
          disabled={disabled || uploading}
          className="flex-1 bg-transparent text-sm text-white placeholder:text-slate-500 outline-none min-w-0 disabled:opacity-50"
        />
        <button
          type="submit"
          disabled={disabled || uploading || !value?.trim()}
          className="w-9 h-9 rounded-full bg-[#5b21b6] hover:bg-[#6d28d9] disabled:opacity-40 disabled:hover:bg-[#5b21b6] flex items-center justify-center flex-shrink-0 transition-colors"
          aria-label="Send message"
        >
          <ArrowUp className="w-4 h-4 text-white" />
        </button>
      </form>
>>>>>>> Stashed changes
    </div>
  );
}
