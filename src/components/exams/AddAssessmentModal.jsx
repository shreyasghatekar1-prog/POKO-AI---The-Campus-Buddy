import { X } from 'lucide-react';

const ASSESSMENT_TYPES = ['Theory Exam', 'Lab Exam', 'Viva', 'Quiz'];

export default function AddAssessmentModal({ isOpen, onClose, onAdd, form, onChange }) {
  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    onAdd?.();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <div className="w-full max-w-md bg-[#0d1222] border border-slate-800/60 rounded-2xl p-6 shadow-2xl">
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-lg font-semibold text-white">Add Assessment</h2>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/5 transition-colors"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="text-xs text-slate-500 mb-1.5 block">Title</label>
            <input
              type="text"
              value={form.title}
              onChange={(e) => onChange('title', e.target.value)}
              placeholder="Assessment title"
              className="w-full px-4 py-2.5 rounded-xl bg-[#0c0f1d] border border-slate-800/60 text-sm text-white placeholder:text-slate-500 outline-none focus:border-indigo-500/50"
              required
            />
          </div>
          <div>
            <label className="text-xs text-slate-500 mb-1.5 block">Type</label>
            <select
              value={form.type}
              onChange={(e) => onChange('type', e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl bg-[#0c0f1d] border border-slate-800/60 text-sm text-white outline-none focus:border-indigo-500/50"
            >
              {ASSESSMENT_TYPES.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs text-slate-500 mb-1.5 block">Date</label>
              <input
                type="date"
                value={form.date}
                onChange={(e) => onChange('date', e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-[#0c0f1d] border border-slate-800/60 text-sm text-white outline-none focus:border-indigo-500/50"
                required
              />
            </div>
            <div>
              <label className="text-xs text-slate-500 mb-1.5 block">Time</label>
              <input
                type="text"
                value={form.time}
                onChange={(e) => onChange('time', e.target.value)}
                placeholder="10:00 AM - 1:00 PM"
                className="w-full px-4 py-2.5 rounded-xl bg-[#0c0f1d] border border-slate-800/60 text-sm text-white placeholder:text-slate-500 outline-none focus:border-indigo-500/50"
              />
            </div>
          </div>
          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-2.5 rounded-xl border border-slate-700 text-sm text-slate-300 hover:text-white transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 py-2.5 rounded-xl bg-[#4f46e5] hover:bg-[#4338ca] text-white text-sm font-medium transition-colors"
            >
              Add Assessment
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
