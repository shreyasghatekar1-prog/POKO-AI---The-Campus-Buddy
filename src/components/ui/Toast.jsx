export default function Toast({ message, onDismiss }) {
  if (!message) return null;

  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 max-w-md w-full px-4">
      <div className="flex items-center justify-between gap-3 bg-[#0d1222] border border-indigo-500/40 text-white text-sm px-4 py-3 rounded-xl shadow-xl">
        <span>{message}</span>
        <button
          type="button"
          onClick={onDismiss}
          className="text-slate-400 hover:text-white text-xs"
        >
          Dismiss
        </button>
      </div>
    </div>
  );
}
