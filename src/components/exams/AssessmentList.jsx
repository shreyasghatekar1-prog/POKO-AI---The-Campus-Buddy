import { ArrowRight } from 'lucide-react';
import { useState, useMemo } from 'react';
import AssessmentRow from './AssessmentRow';

export default function AssessmentList({ assessments, onDelete, onViewAll, remindersEnabled, onToggleReminder }) {
  const [selectedType, setSelectedType] = useState('All Types');
  const [selectedSubject, setSelectedSubject] = useState('All Subjects');
  const [selectedSort, setSelectedSort] = useState('date');

  // Extract unique subject names from assessments to populate the subjects filter
  const subjectsList = useMemo(() => {
    const subjects = new Set();
    assessments.forEach((a) => {
      const title = a.title || '';
      let subject = title;
      const cleanWords = [
        'Lab Exam', 'Exam', 'Viva', 'Quiz', 'Review', 'Preparation',
        'Midterm', 'Final', 'Test', 'Assignment'
      ];
      cleanWords.forEach((word) => {
        subject = subject.replace(new RegExp(`\\b${word}\\b`, 'gi'), '');
      });
      subject = subject.replace(/[-\u2013\u2014|()]/g, ' ').replace(/\s+/g, ' ').trim();
      if (subject && subject.length > 1) {
        // Keep it clean and short, capitalize first letters
        const formatted = subject.split(' ').map(w => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase()).join(' ');
        subjects.add(formatted);
      }
    });
    return ['All Subjects', ...Array.from(subjects)];
  }, [assessments]);

  // Apply filters and sorting
  const filteredAndSortedAssessments = useMemo(() => {
    let list = [...assessments];

    if (selectedType !== 'All Types') {
      list = list.filter((a) => a.type === selectedType);
    }

    if (selectedSubject !== 'All Subjects') {
      list = list.filter((a) => {
        const title = (a.title || '').toLowerCase();
        const subtitle = (a.subtitle || '').toLowerCase();
        const subLower = selectedSubject.toLowerCase();
        return title.includes(subLower) || subtitle.includes(subLower);
      });
    }

    if (selectedSort === 'date') {
      list.sort((a, b) => a.daysLeftInt - b.daysLeftInt);
    } else if (selectedSort === 'title') {
      list.sort((a, b) => (a.title || '').localeCompare(b.title || ''));
    } else if (selectedSort === 'type') {
      list.sort((a, b) => (a.type || '').localeCompare(b.type || ''));
    }

    return list;
  }, [assessments, selectedType, selectedSubject, selectedSort]);

  const handleResetFilters = () => {
    setSelectedType('All Types');
    setSelectedSubject('All Subjects');
    setSelectedSort('date');
    onViewAll?.();
  };

  return (
    <div className="bg-[#0d1222]/40 border border-slate-800/60 rounded-2xl p-6">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <h2 className="text-lg font-semibold text-white">Upcoming Assessments</h2>
        <div className="flex flex-wrap items-center gap-2">
          <select
            value={selectedType}
            onChange={(e) => setSelectedType(e.target.value)}
            className="px-3 py-2 rounded-xl bg-[#0c0f1d] border border-slate-800/60 text-xs text-slate-300 outline-none cursor-pointer"
          >
            <option value="All Types">All Types</option>
            <option value="Theory Exam">Theory Exam</option>
            <option value="Lab Exam">Lab Exam</option>
            <option value="Viva">Viva</option>
            <option value="Quiz">Quiz</option>
          </select>
          <select
            value={selectedSubject}
            onChange={(e) => setSelectedSubject(e.target.value)}
            className="px-3 py-2 rounded-xl bg-[#0c0f1d] border border-slate-800/60 text-xs text-slate-300 outline-none cursor-pointer max-w-[150px]"
          >
            {subjectsList.map((subject) => (
              <option key={subject} value={subject}>
                {subject}
              </option>
            ))}
          </select>
          <select
            value={selectedSort}
            onChange={(e) => setSelectedSort(e.target.value)}
            className="px-3 py-2 rounded-xl bg-[#0c0f1d] border border-slate-800/60 text-xs text-slate-300 outline-none cursor-pointer"
          >
            <option value="date">Sort by: Date</option>
            <option value="title">Sort by: Title</option>
            <option value="type">Sort by: Type</option>
          </select>
        </div>
      </div>

      <div className="space-y-3">
        {filteredAndSortedAssessments.length === 0 ? (
          <p className="text-sm text-slate-500 py-8 text-center">No assessments in this view.</p>
        ) : (
          filteredAndSortedAssessments.map((a) => (
            <AssessmentRow
              key={a.id}
              assessment={a}
              onDelete={onDelete}
              isReminderActive={remindersEnabled?.includes(a.id)}
              onToggleReminder={onToggleReminder}
            />
          ))
        )}
      </div>

      <button
        type="button"
        onClick={handleResetFilters}
        className="flex items-center gap-1 text-sm text-[#a855f7] hover:text-[#c084fc] mt-4 transition-colors cursor-pointer"
      >
        View All Assessments
        <ArrowRight className="w-4 h-4" />
      </button>
    </div>
  );
}
