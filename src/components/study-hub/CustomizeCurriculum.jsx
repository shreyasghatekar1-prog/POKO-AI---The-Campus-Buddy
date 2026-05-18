import {
  Plus,
  Trash2,
  ArrowLeftRight,
  Flag,
  Target,
} from 'lucide-react';

const actions = [
  {
    id: 'add',
    title: 'Add Course',
    description: 'Add a new subject to your curriculum',
    Icon: Plus,
    iconBg: 'bg-purple-500/20',
    iconText: 'text-purple-400',
  },
  {
    id: 'remove',
    title: 'Remove Course',
    description: 'Remove subjects you no longer need',
    Icon: Trash2,
    iconBg: 'bg-pink-500/20',
    iconText: 'text-pink-400',
  },
  {
    id: 'reorder',
    title: 'Reorder Courses',
    description: 'Change the order of your subjects',
    Icon: ArrowLeftRight,
    iconBg: 'bg-purple-500/20',
    iconText: 'text-purple-400',
  },
  {
    id: 'priorities',
    title: 'Set Priorities',
    description: 'Mark important subjects as priority',
    Icon: Flag,
    iconBg: 'bg-pink-500/20',
    iconText: 'text-pink-400',
  },
  {
    id: 'goals',
    title: 'Set Goals',
    description: 'Define learning goals per subject',
    Icon: Target,
    iconBg: 'bg-blue-500/20',
    iconText: 'text-blue-400',
  },
];

export default function CustomizeCurriculum() {
  return (
    <div className="bg-[#0d1222]/60 border border-slate-800/60 rounded-2xl p-6">
      <h2 className="text-lg font-semibold text-white">Customize Your Curriculum</h2>
      <p className="text-sm text-slate-400 mt-1 mb-5">Full control in your hands.</p>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
        {actions.map((action) => (
          <button
            key={action.id}
            type="button"
            className="flex flex-col items-center text-center p-4 rounded-xl bg-[#0c0f1d]/60 border border-slate-800/40 hover:border-indigo-500/30 transition-colors group"
          >
            <div
              className={`w-10 h-10 rounded-full flex items-center justify-center mb-3 ${action.iconBg}`}
            >
              <action.Icon className={`w-5 h-5 ${action.iconText}`} />
            </div>
            <p className="text-xs font-semibold text-white mb-1">{action.title}</p>
            <p className="text-[10px] text-slate-500 leading-relaxed">{action.description}</p>
          </button>
        ))}
      </div>
    </div>
  );
}
