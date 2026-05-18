import { Copy } from 'lucide-react';

const PYTHON_KEYWORDS = new Set([
  'def', 'return', 'for', 'in', 'range', 'if', 'else', 'elif', 'while',
  'import', 'from', 'class', 'True', 'False', 'None', 'and', 'or', 'not',
]);

function highlightPython(code) {
  const lines = code.split('\n');

  return lines.map((line, lineIdx) => {
    const tokens = line.split(/(\b|\s+|[()[\]:=+\-*/])/).filter(Boolean);

    return (
      <span key={lineIdx}>
        {tokens.map((token, i) => {
          if (PYTHON_KEYWORDS.has(token)) {
            return (
              <span key={i} className="text-[#c084fc]">
                {token}
              </span>
            );
          }
          if (/^\d+$/.test(token)) {
            return (
              <span key={i} className="text-[#fbbf24]">
                {token}
              </span>
            );
          }
          if (token.startsWith('"') || token.startsWith("'")) {
            return (
              <span key={i} className="text-[#86efac]">
                {token}
              </span>
            );
          }
          return <span key={i}>{token}</span>;
        })}
        {lineIdx < lines.length - 1 && '\n'}
      </span>
    );
  });
}

export default function CodeBlock({ codeBlock }) {
  const { language, code, title, copyable, complexity } = codeBlock;

  const handleCopy = () => {
    navigator.clipboard?.writeText(code);
  };

  return (
    <div className="space-y-2">
      {title && <p className="text-sm text-slate-200 leading-relaxed">{title}</p>}
      <div className="rounded-xl bg-[#070913] border border-slate-800/60 overflow-hidden">
        <div className="flex items-center justify-between px-4 py-2 border-b border-slate-800/60 bg-[#0c0f1d]">
          <span className="text-xs text-slate-400 font-medium">{language}</span>
          {copyable && (
            <button
              type="button"
              onClick={handleCopy}
              className="flex items-center gap-1.5 text-xs text-slate-400 hover:text-white transition-colors"
            >
              <Copy className="w-3.5 h-3.5" />
              Copy
            </button>
          )}
        </div>
        <pre className="p-4 text-sm text-slate-300 font-mono leading-relaxed overflow-x-auto">
          <code>{highlightPython(code)}</code>
        </pre>
      </div>
      {complexity && (
        <div className="space-y-0.5 text-xs text-slate-400">
          <p>{complexity.time}</p>
          <p>{complexity.space}</p>
        </div>
      )}
    </div>
  );
}
