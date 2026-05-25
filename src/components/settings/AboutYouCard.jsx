import { Plus, X } from 'lucide-react';

const MAX_BIO = 200;

export default function AboutYouCard({ bio, interests, onBioChange, onRemoveInterest, onAddInterest }) {
  const charCount = bio.length;

  const handleAddClick = () => {
    const value = window.prompt('Add an interest:');
    if (value?.trim()) onAddInterest(value.trim());
  };

  return (
    <div className="bg-[#0d1222]/40 backdrop-blur-md border border-slate-800/60 rounded-2xl p-6">
      <h2 className="text-lg font-semibold text-white mb-4">About You</h2>

      <div className="mb-6">
        <label className="text-[11px] font-medium text-slate-500 uppercase tracking-wide mb-1.5 block">
          Bio
        </label>
        <div className="relative">
          <textarea
            value={bio}
            onChange={(e) => onBioChange(e.target.value.slice(0, MAX_BIO))}
            rows={4}
            placeholder="Tell us about yourself..."
            className="w-full px-4 py-3 rounded-xl bg-[#0c0f1d] border border-slate-800/60 text-sm text-white placeholder:text-slate-500 outline-none focus:border-indigo-500/50 resize-none"
          />
          <span className="absolute bottom-3 right-3 text-[10px] text-slate-500">
            {charCount}/{MAX_BIO}
          </span>
        </div>
      </div>

      <div>
        <p className="text-sm font-medium text-white mb-3">Interests</p>
        <div className="flex flex-wrap gap-2">
          {interests.map((interest) => (
            <span
              key={interest}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-indigo-500/20 border border-indigo-500/30 text-sm text-indigo-200"
            >
              {interest}
              <button
                type="button"
                onClick={() => onRemoveInterest(interest)}
                className="p-0.5 rounded-full hover:bg-indigo-500/30 text-indigo-300 hover:text-white transition-colors"
                aria-label={`Remove ${interest}`}
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </span>
          ))}
          <button
            type="button"
            onClick={handleAddClick}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full border border-dashed border-slate-600 text-sm text-slate-400 hover:text-[#a855f7] hover:border-indigo-500/40 transition-colors"
          >
            <Plus className="w-3.5 h-3.5" />
            Add Interest
          </button>
        </div>
      </div>
    </div>
  );
}
