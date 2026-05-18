export default function ProgressBar({ percent, className = '' }) {
  const clamped = Math.min(100, Math.max(0, percent));

  return (
    <div className={`h-1.5 w-full rounded-full bg-slate-800 overflow-hidden ${className}`}>
      <div
        className="h-full rounded-full bg-gradient-to-r from-[#6366f1] to-[#a855f7] transition-all duration-300"
        style={{ width: `${clamped}%` }}
      />
    </div>
  );
}
