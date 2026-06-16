import { useState } from 'react';
import { Bot, HelpCircle, Layers, ArrowLeft, RefreshCw, Eye, EyeOff } from 'lucide-react';
import AppShell from '../components/layout/AppShell';
import Card from '../components/ui/Card';

const FLASHCARD_PRESETS = {
  'Data Structures & Algorithms': [
    { q: 'What is a Hash Collision?', a: 'A collision occurs when two different keys hash to the same index in a hash table. Common resolution techniques are Chaining and Open Addressing.' },
    { q: 'Explain the difference between BFS and DFS.', a: 'BFS explores neighbor nodes first (level-by-level) using a Queue. DFS explores depth/branches first using recursion or a Stack.' },
    { q: 'What is a Balanced Binary Tree?', a: 'A binary tree in which the height difference between the left and right subtrees of any node is at most 1 (e.g., AVL trees or Red-Black trees).' },
  ],
  'Database Management Systems': [
    { q: 'What is the ACID property?', a: 'Atomicity (all or nothing), Consistency (preserves validity), Isolation (concurrent execution matches sequential), and Durability (transactions are permanent).' },
    { q: 'What is a Foreign Key?', a: 'An attribute or collection of attributes in a relation that references the primary key of another relation to enforce referential integrity.' },
    { q: 'What is a Database Index?', a: 'A data structure (often a B-Tree or Hash Table) that improves the speed of data retrieval operations on a table at the cost of additional writes.' },
  ],
  'Operating Systems': [
    { q: 'What is Virtual Memory?', a: 'A memory management technique that mapped logical addresses to physical storage, allowing execution of processes that exceed physical RAM size.' },
    { q: 'What is paging and page fault?', a: 'Paging divides memory into fixed pages. A page fault occurs when a process attempts to access a page that is not currently loaded in physical RAM.' },
    { q: 'What is a Semaphore?', a: 'A synchronization tool (an integer variable) used to manage concurrent access to shared resources in multi-threaded environments.' },
  ],
};

export default function FlashcardGenerator({ onNavigate }) {
  const [subject, setSubject] = useState('Data Structures & Algorithms');
  const [generating, setGenerating] = useState(false);
  const [cards, setCards] = useState(null);
  const [flipped, setFlipped] = useState({});

  const handleGenerate = () => {
    setGenerating(true);
    setFlipped({});
    setTimeout(() => {
      setCards(FLASHCARD_PRESETS[subject] || FLASHCARD_PRESETS['Data Structures & Algorithms']);
      setGenerating(false);
    }, 1200);
  };

  const toggleFlip = (idx) => {
    setFlipped((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  return (
    <AppShell activePage="Exams & Quizzes" onNavigate={onNavigate}>
      <div className="p-8 max-w-4xl mx-auto space-y-6">
        <div className="flex items-center gap-3">
          <button
            onClick={() => onNavigate('Dashboard')}
            className="p-2 rounded-xl bg-[#0c0f1d] border border-slate-800/60 text-slate-400 hover:text-white hover:border-indigo-500/30 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-2xl font-bold text-white">AI Flashcard Generator</h1>
            <p className="text-slate-400 text-sm">Generate visual flashcard decks with Poko AI to lock in concepts.</p>
          </div>
        </div>

        <Card title="Configure Deck">
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
                Choose Topic Area
              </label>
              <select
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className="w-full bg-[#0c0f1d] border border-slate-800/60 rounded-xl px-4 py-3 text-sm text-white focus:border-indigo-500/50 outline-none"
              >
                {Object.keys(FLASHCARD_PRESETS).map((sub) => (
                  <option key={sub} value={sub}>
                    {sub}
                  </option>
                ))}
              </select>
            </div>

            <button
              onClick={handleGenerate}
              disabled={generating}
              className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl bg-[#4f46e5] hover:bg-[#4338ca] disabled:bg-[#4f46e5]/50 text-white font-medium transition-colors text-sm"
            >
              {generating ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  Generating Decks...
                </>
              ) : (
                <>
                  <Layers className="w-4 h-4" />
                  Generate Flashcard Deck
                </>
              )}
            </button>
          </div>
        </Card>

        {generating && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 animate-pulse">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="h-48 bg-[#0d1222] border border-slate-900 rounded-2xl p-6" />
            ))}
          </div>
        )}

        {!generating && cards && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {cards.map((card, idx) => {
              const isFlipped = flipped[idx];
              return (
                <div
                  key={idx}
                  onClick={() => toggleFlip(idx)}
                  className="group relative h-52 w-full rounded-2xl bg-[#0c0f1d] border border-slate-800/60 hover:border-indigo-500/40 p-6 flex flex-col justify-between cursor-pointer transition-all duration-300 shadow-md shadow-black/10 select-none"
                >
                  <div className="flex justify-between items-start">
                    <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">
                      Card {idx + 1}
                    </span>
                    {isFlipped ? (
                      <EyeOff className="w-4 h-4 text-indigo-400" />
                    ) : (
                      <Eye className="w-4 h-4 text-slate-500 group-hover:text-indigo-400 transition-colors" />
                    )}
                  </div>

                  <div className="my-auto">
                    {isFlipped ? (
                      <p className="text-indigo-300 text-xs leading-relaxed text-center font-medium animate-fadeIn">
                        {card.a}
                      </p>
                    ) : (
                      <p className="text-white text-sm font-semibold leading-relaxed text-center">
                        {card.q}
                      </p>
                    )}
                  </div>

                  <div className="text-center">
                    <p className="text-[10px] text-slate-500 group-hover:text-slate-400">
                      {isFlipped ? 'Click card to show question' : 'Click card to reveal answer'}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </AppShell>
  );
}
