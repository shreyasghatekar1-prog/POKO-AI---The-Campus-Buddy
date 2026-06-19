const TABS = ['Profile', 'Preferences', 'Notifications', 'Appearance', 'Privacy & Data'];

export default function SettingsTabs({ activeTab, onTabChange }) {
  return (
    <div className="flex items-center gap-2 mb-6 sm:mb-8 overflow-x-auto pb-1 -mx-1 px-1 scrollbar-thin">
      {TABS.map((tab) => (
        <button
          key={tab}
          type="button"
          onClick={() => onTabChange(tab)}
          className={`px-4 py-2 rounded-xl text-sm font-medium transition-colors whitespace-nowrap flex-shrink-0 ${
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
