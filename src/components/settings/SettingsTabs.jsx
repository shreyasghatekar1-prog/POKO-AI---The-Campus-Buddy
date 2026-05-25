const TABS = ['Profile', 'Preferences', 'Notifications', 'Appearance', 'Privacy & Data'];

export default function SettingsTabs({ activeTab, onTabChange }) {
  return (
    <div className="flex flex-wrap items-center gap-2 mb-8">
      {TABS.map((tab) => (
        <button
          key={tab}
          type="button"
          onClick={() => onTabChange(tab)}
          className={`px-4 py-2 rounded-xl text-sm font-medium transition-colors ${
            activeTab === tab
              ? 'bg-[#4f46e5] text-white'
              : 'bg-[#0d1222] text-slate-400 border border-slate-800/60 hover:text-white'
          }`}
        >
          {tab}
        </button>
      ))}
    </div>
  );
}
