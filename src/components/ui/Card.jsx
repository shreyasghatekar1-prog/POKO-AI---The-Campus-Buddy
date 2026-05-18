export default function Card({ title, children, className = '' }) {
  return (
    <div
      className={`bg-[#0d1222] border border-slate-800/50 rounded-2xl p-6 ${className}`}
    >
      {title && (
        <h3 className="text-white font-semibold text-base mb-4">{title}</h3>
      )}
      {children}
    </div>
  );
}
