import Card from '../ui/Card';

export default function RecentResults({ results }) {
  return (
    <Card title="Recent Results" className="h-full">
      <ul className="space-y-4">
        {results.map((result) => (
          <li
            key={result.id}
            className="flex items-center justify-between gap-3 pb-4 border-b border-slate-800/40 last:border-0 last:pb-0"
          >
            <div className="min-w-0">
              <p className="text-sm font-medium text-white truncate">{result.title}</p>
              <p className="text-xs text-slate-500 mt-0.5">{result.date}</p>
            </div>
            <span className="flex-shrink-0 text-xs font-semibold px-2.5 py-1 rounded-full bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
              {result.score}%
            </span>
          </li>
        ))}
      </ul>
    </Card>
  );
}
