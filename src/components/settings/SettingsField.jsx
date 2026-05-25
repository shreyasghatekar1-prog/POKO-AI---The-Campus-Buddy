export function SettingsInput({ label, value, onChange, type = 'text', disabled = false }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-[11px] font-medium text-slate-500 uppercase tracking-wide">
        {label}
      </label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        disabled={disabled}
        className="w-full px-4 py-2.5 rounded-xl bg-[#0c0f1d] border border-slate-800/60 text-sm text-white placeholder:text-slate-500 outline-none focus:border-indigo-500/50 disabled:opacity-60 disabled:cursor-not-allowed"
      />
    </div>
  );
}

export function SettingsSelect({ label, value, onChange, options }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-[11px] font-medium text-slate-500 uppercase tracking-wide">
        {label}
      </label>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full px-4 py-2.5 rounded-xl bg-[#0c0f1d] border border-slate-800/60 text-sm text-white outline-none focus:border-indigo-500/50 appearance-none cursor-pointer"
      >
        {options.map((opt) => (
          <option key={opt} value={opt}>
            {opt}
          </option>
        ))}
      </select>
    </div>
  );
}
