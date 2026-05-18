export default function Input({
  placeholder,
  value,
  onChange,
  className = '',
  icon: Icon,
  ...props
}) {
  return (
    <div className={`relative flex items-center ${className}`}>
      {Icon && (
        <Icon className="absolute left-3 w-4 h-4 text-slate-500 pointer-events-none" />
      )}
      <input
        type="text"
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        className={`w-full bg-[#0c0f1d] border border-slate-800/60 rounded-xl text-sm text-white placeholder:text-slate-500 outline-none focus:border-indigo-500/50 transition-colors ${
          Icon ? 'pl-10 pr-4 py-2.5' : 'px-4 py-2.5'
        }`}
        {...props}
      />
    </div>
  );
}
