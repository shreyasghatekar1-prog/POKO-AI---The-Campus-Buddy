import { Bot, Check, CheckCheck } from 'lucide-react';
import CodeBlock from './CodeBlock';

function AiAvatar() {
  return (
    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#6366f1] to-[#5b21b6] flex items-center justify-center flex-shrink-0">
      <Bot className="w-4 h-4 text-white" strokeWidth={1.5} />
    </div>
  );
}

function formatAiText(text, firstName) {
  const greeting = text.replace(/Hello User!/g, `Hello ${firstName}!`);

  return greeting.split('\n').map((line, i) => {
    const trimmed = line.trim();

    if (
      trimmed === 'Key idea:' ||
      trimmed === 'Example: Fibonacci Sequence' ||
      trimmed.startsWith('Find the nth') ||
      trimmed.startsWith('Naive recursion') ||
      trimmed.startsWith('With DP,')
    ) {
      return (
        <p key={i} className={trimmed.endsWith(':') ? 'font-semibold text-white mt-3 mb-1' : 'text-slate-300 text-sm leading-relaxed'}>
          {line}
        </p>
      );
    }

    if (trimmed.startsWith('- ')) {
      return (
        <li key={i} className="text-slate-300 text-sm ml-4 list-disc leading-relaxed">
          {trimmed.slice(2)}
        </li>
      );
    }

    if (trimmed === '') return <br key={i} />;

    return (
      <p key={i} className="text-slate-300 text-sm leading-relaxed">
        {line}
      </p>
    );
  });
}

function StatusIcon({ status }) {
  if (status === 'received') {
    return <CheckCheck className="w-3.5 h-3.5 text-indigo-300" />;
  }
  if (status === 'sent') {
    return <Check className="w-3.5 h-3.5 text-indigo-300/70" />;
  }
  return null;
}

export default function MessageBubble({ message, firstName }) {
  const isUser = message.sender === 'user';

  if (isUser) {
    return (
      <div className="flex justify-end mb-6">
        <div className="max-w-[85%] sm:max-w-[75%]">
          <div className="bg-[#5b21b6] backdrop-blur-sm border border-indigo-500/30 rounded-2xl rounded-tr-md px-5 py-3.5 shadow-lg shadow-purple-900/20">
            <p className="text-sm text-white leading-relaxed">{message.text}</p>
          </div>
          <div className="flex items-center justify-end gap-1.5 mt-1.5 pr-1">
            <span className="text-[11px] text-slate-500">{message.timestamp}</span>
            <StatusIcon status={message.status} />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex gap-3 mb-6">
      <AiAvatar />
      <div className="max-w-[90%] sm:max-w-[80%] flex-1 min-w-0">
        <div className="bg-[#0d1222] border border-slate-800/50 rounded-2xl rounded-tl-md px-5 py-4">
          {message.type === 'code' ? (
            <CodeBlock codeBlock={message.codeBlock} />
          ) : (
            <div className="space-y-0.5">
              {formatAiText(message.text, firstName)}
            </div>
          )}
        </div>
        <p className="text-[11px] text-slate-500 mt-1.5 ml-1">{message.timestamp}</p>
      </div>
    </div>
  );
}
