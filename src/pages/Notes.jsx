import { useState } from 'react';
import { ArrowLeft, BookOpen, Search, FileText, Plus, Trash } from 'lucide-react';
import AppShell from '../components/layout/AppShell';
import Card from '../components/ui/Card';
import Input from '../components/ui/Input';

export default function Notes({ onNavigate }) {
  const [search, setSearch] = useState('');
  const [notes, setNotes] = useState([
    {
      id: 1,
      title: 'Operating Systems - Process Scheduling',
      content: 'CPU scheduling deals with the problem of choosing which process in the ready queue is to be allocated the CPU. Common scheduling algorithms include FCFS, SJF, Priority, and Round Robin.',
      date: 'Jun 14, 2026',
    },
    {
      id: 2,
      title: 'Database Systems - Relational Algebra',
      content: 'Relational algebra is a procedural query language, which takes relations as input and yields relations as output. Fundamental operations: Select, Project, Union, Set Difference, Cartesian Product, and Rename.',
      date: 'Jun 15, 2026',
    },
  ]);

  const [newTitle, setNewTitle] = useState('');
  const [newContent, setNewContent] = useState('');
  const [isAdding, setIsAdding] = useState(false);

  const handleAddNote = () => {
    if (!newTitle.trim() || !newContent.trim()) return;
    const note = {
      id: Date.now(),
      title: newTitle,
      content: newContent,
      date: new Date().toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      }),
    };
    setNotes((prev) => [note, ...prev]);
    setNewTitle('');
    setNewContent('');
    setIsAdding(false);
  };

  const handleDelete = (id) => {
    setNotes((prev) => prev.filter((note) => note.id !== id));
  };

  const filteredNotes = notes.filter(
    (n) =>
      n.title.toLowerCase().includes(search.toLowerCase()) ||
      n.content.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <AppShell activePage="Study Hub" onNavigate={onNavigate}>
      <div className="p-8 max-w-4xl mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              onClick={() => onNavigate('Dashboard')}
              className="p-2 rounded-xl bg-[#0c0f1d] border border-slate-800/60 text-slate-400 hover:text-white hover:border-indigo-500/30 transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <div>
              <h1 className="text-2xl font-bold text-white">Study Notes</h1>
              <p className="text-slate-400 text-sm">Upload, write, and manage your academic notes repository.</p>
            </div>
          </div>
          <button
            onClick={() => setIsAdding(!isAdding)}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold transition-colors"
          >
            <Plus className="w-4 h-4" />
            {isAdding ? 'Cancel' : 'Write Note'}
          </button>
        </div>

        {isAdding && (
          <Card title="Add New Note">
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-400 uppercase mb-2">Note Title</label>
                <input
                  type="text"
                  placeholder="e.g. Computer Networks - OSI Model"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  className="w-full bg-[#0c0f1d] border border-slate-800/60 rounded-xl px-4 py-3 text-sm text-white focus:border-indigo-500/50 outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-400 uppercase mb-2">Content</label>
                <textarea
                  rows={4}
                  placeholder="Write your study notes details here..."
                  value={newContent}
                  onChange={(e) => setNewContent(e.target.value)}
                  className="w-full bg-[#0c0f1d] border border-slate-800/60 rounded-xl px-4 py-3 text-sm text-white focus:border-indigo-500/50 outline-none resize-none"
                />
              </div>
              <button
                onClick={handleAddNote}
                className="w-full py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold transition-colors"
              >
                Save Note
              </button>
            </div>
          </Card>
        )}

        <div className="relative">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
          <input
            type="text"
            placeholder="Search notes..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-[#0c0f1d] border border-slate-800/60 rounded-xl pl-10 pr-4 py-3 text-sm text-white focus:border-indigo-500/50 outline-none"
          />
        </div>

        <div className="space-y-4">
          {filteredNotes.length === 0 ? (
            <div className="text-center py-12 bg-[#0c0f1d] rounded-2xl border border-slate-800/40">
              <BookOpen className="w-10 h-10 text-slate-600 mx-auto mb-2" />
              <p className="text-slate-400 text-sm">No notes found. Create your first note or check back later!</p>
            </div>
          ) : (
            filteredNotes.map((note) => (
              <Card key={note.id}>
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-start gap-3 flex-1 min-w-0">
                    <div className="w-9 h-9 rounded-xl bg-[#6366f1]/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <FileText className="w-4 h-4 text-indigo-400" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="text-sm font-semibold text-white truncate">{note.title}</h3>
                      <p className="text-[11px] text-slate-500 mt-0.5">{note.date}</p>
                      <p className="text-slate-300 text-xs leading-relaxed mt-3 whitespace-pre-line">
                        {note.content}
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() => handleDelete(note.id)}
                    className="p-1.5 rounded-lg border border-slate-800/60 text-slate-500 hover:text-red-400 hover:border-red-500/20 hover:bg-red-500/5 transition-all flex-shrink-0"
                    aria-label="Delete note"
                  >
                    <Trash className="w-3.5 h-3.5" />
                  </button>
                </div>
              </Card>
            ))
          )}
        </div>
      </div>
    </AppShell>
  );
}
