import { useState } from 'react';
import { Bot, HelpCircle, CheckCircle2, XCircle, ArrowLeft, RefreshCw } from 'lucide-react';
import AppShell from '../components/layout/AppShell';
import Card from '../components/ui/Card';

const PRESETS = {
  'Data Structures & Algorithms': [
    {
      q: 'What is the worst-case time complexity of inserting a node into a Binary Search Tree (BST)?',
      a: ['O(1)', 'O(log n)', 'O(n)', 'O(n log n)'],
      c: 2,
    },
    {
      q: 'Which data structure uses LIFO (Last In First Out) ordering?',
      a: ['Queue', 'Stack', 'Heap', 'Graph'],
      c: 1,
    },
    {
      q: 'Which algorithm is used to find the shortest path in a weighted graph with non-negative edge weights?',
      a: ["Dijkstra's Algorithm", "Kruskal's Algorithm", "Prim's Algorithm", 'Depth-First Search'],
      c: 0,
    },
  ],
  'Database Management Systems': [
    {
      q: 'Which normal form deals with removing transitive dependencies?',
      a: ['1NF', '2NF', '3NF', 'BCNF'],
      c: 2,
    },
    {
      q: 'What is a primary key that consists of more than one attribute called?',
      a: ['Foreign Key', 'Composite Key', 'Candidate Key', 'Super Key'],
      c: 1,
    },
    {
      q: 'Which SQL clause is used to filter records after grouping?',
      a: ['WHERE', 'ORDER BY', 'HAVING', 'SELECT'],
      c: 2,
    },
  ],
  'Operating Systems': [
    {
      q: 'Which of the following is a classic synchronization problem in OS?',
      a: ['Traveling Salesman', 'Dining Philosophers', 'Knapsack Problem', 'Tower of Hanoi'],
      c: 1,
    },
    {
      q: 'What is it called when two or more processes are blocked indefinitely waiting for each other?',
      a: ['Starvation', 'Deadlock', 'Thrashing', 'Paging'],
      c: 1,
    },
    {
      q: 'Which memory allocation scheme is subject to external fragmentation?',
      a: ['Paging', 'Segmentation', 'Virtual Memory', 'Swapping'],
      c: 1,
    },
  ],
};

export default function QuizGenerator({ onNavigate }) {
  const [subject, setSubject] = useState('Data Structures & Algorithms');
  const [generating, setGenerating] = useState(false);
  const [quiz, setQuiz] = useState(null);
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const handleGenerate = () => {
    setGenerating(true);
    setSubmitted(false);
    setAnswers({});
    setTimeout(() => {
      setQuiz(PRESETS[subject] || PRESETS['Data Structures & Algorithms']);
      setGenerating(false);
    }, 1200);
  };

  const handleSelectOption = (qIdx, optIdx) => {
    if (submitted) return;
    setAnswers((prev) => ({ ...prev, [qIdx]: optIdx }));
  };

  const handleSubmit = () => {
    setSubmitted(true);
  };

  const getScore = () => {
    if (!quiz) return 0;
    return quiz.reduce((score, q, idx) => (answers[idx] === q.c ? score + 1 : score), 0);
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
            <h1 className="text-2xl font-bold text-white">AI Quiz Generator</h1>
            <p className="text-slate-400 text-sm">Generate real-time custom quizzes on any topic using Poko AI.</p>
          </div>
        </div>

        <Card title="Configure Quiz Session">
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
                Select Subject Area
              </label>
              <select
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className="w-full bg-[#0c0f1d] border border-slate-800/60 rounded-xl px-4 py-3 text-sm text-white focus:border-indigo-500/50 outline-none"
              >
                {Object.keys(PRESETS).map((sub) => (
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
                  Generating Questions...
                </>
              ) : (
                <>
                  <Bot className="w-4 h-4" />
                  Generate Quiz with Poko AI
                </>
              )}
            </button>
          </div>
        </Card>

        {generating && (
          <div className="space-y-4 animate-pulse">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-44 bg-[#0d1222] border border-slate-900 rounded-2xl p-6" />
            ))}
          </div>
        )}

        {!generating && quiz && (
          <div className="space-y-6">
            {quiz.map((question, qIdx) => {
              const selectedIdx = answers[qIdx];
              return (
                <Card key={qIdx} className="border border-slate-900/60">
                  <div className="flex items-start gap-3 mb-4">
                    <span className="w-6 h-6 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 flex items-center justify-center text-xs font-semibold flex-shrink-0 mt-0.5">
                      {qIdx + 1}
                    </span>
                    <p className="text-white font-medium text-sm leading-relaxed">{question.q}</p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pl-9">
                    {question.a.map((option, optIdx) => {
                      const isSelected = selectedIdx === optIdx;
                      const isCorrect = question.c === optIdx;
                      const isWrongChoice = isSelected && !isCorrect;

                      let style = 'bg-[#0c0f1d] border-slate-800/60 text-slate-300 hover:border-indigo-500/30';
                      if (submitted) {
                        if (isCorrect) {
                          style = 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400';
                        } else if (isWrongChoice) {
                          style = 'bg-red-500/10 border-red-500/30 text-red-400';
                        } else {
                          style = 'bg-[#0c0f1d]/40 border-slate-900/40 text-slate-600';
                        }
                      } else if (isSelected) {
                        style = 'bg-[#6366f1]/10 border-indigo-500/50 text-white';
                      }

                      return (
                        <button
                          key={optIdx}
                          onClick={() => handleSelectOption(qIdx, optIdx)}
                          disabled={submitted}
                          className={`flex items-center gap-3 px-4 py-3 rounded-xl border text-left text-xs transition-colors ${style}`}
                        >
                          <span className={`w-4 h-4 rounded-full border flex items-center justify-center flex-shrink-0 ${
                            isSelected 
                              ? 'border-indigo-500 bg-indigo-500 text-white' 
                              : 'border-slate-700'
                          }`}>
                            {isSelected && <span className="w-1.5 h-1.5 rounded-full bg-white" />}
                          </span>
                          <span className="flex-1 leading-normal">{option}</span>
                          {submitted && isCorrect && <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0" />}
                          {submitted && isWrongChoice && <XCircle className="w-4 h-4 text-red-500 flex-shrink-0" />}
                        </button>
                      );
                    })}
                  </div>
                </Card>
              );
            })}

            {!submitted ? (
              <button
                onClick={handleSubmit}
                disabled={Object.keys(answers).length < quiz.length}
                className="w-full py-4 rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:bg-slate-800/60 disabled:text-slate-600 text-white font-semibold transition-colors text-sm"
              >
                Submit Answers
              </button>
            ) : (
              <Card className="bg-gradient-to-r from-indigo-950/20 to-purple-950/20 border-indigo-500/30">
                <div className="flex flex-col items-center text-center p-4">
                  <Bot className="w-12 h-12 text-indigo-400 mb-2" />
                  <h3 className="text-lg font-bold text-white">Quiz Completed!</h3>
                  <p className="text-slate-400 text-xs mt-1 mb-4">
                    You scored <span className="text-indigo-400 font-bold text-base">{getScore()}</span> out of{' '}
                    <span className="font-semibold text-white">{quiz.length}</span>.
                  </p>
                  <div className="flex gap-3">
                    <button
                      onClick={handleGenerate}
                      className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold transition-colors"
                    >
                      Try Another Quiz
                    </button>
                    <button
                      onClick={() => onNavigate('Dashboard')}
                      className="px-5 py-2.5 rounded-xl bg-[#0c0f1d] border border-slate-800/60 text-slate-300 hover:text-white transition-colors text-xs"
                    >
                      Back to Dashboard
                    </button>
                  </div>
                </div>
              </Card>
            )}
          </div>
        )}
      </div>
    </AppShell>
  );
}
