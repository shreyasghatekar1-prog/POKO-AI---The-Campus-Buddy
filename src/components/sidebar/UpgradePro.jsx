export default function UpgradePro() {
  return (
    <div className="mx-3 mb-3 p-4 rounded-2xl bg-gradient-to-br from-[#4f46e5]/30 to-[#7c3aed]/20 border border-indigo-500/20">
      <p className="text-white text-sm font-semibold mb-1">Upgrade to Pro</p>
      <p className="text-slate-400 text-xs mb-3 leading-relaxed">
        Unlock unlimited AI chats, advanced analytics, and more.
      </p>
      <button
        type="button"
        className="w-full py-2 rounded-xl bg-[#4f46e5] hover:bg-[#4338ca] text-white text-sm font-medium transition-colors"
      >
        Upgrade Now
      </button>
    </div>
  );
}
