import { useMemo, useState, useEffect } from 'react';
import AppShell from '../components/layout/AppShell';
import ExamsHeader from '../components/exams/ExamsHeader';
import ExamsToolbar from '../components/exams/ExamsToolbar';
import AddAssessmentModal from '../components/exams/AddAssessmentModal';
import KpiStatsRow from '../components/exams/KpiStatsRow';
import AssessmentList from '../components/exams/AssessmentList';
import AssessmentCalendar from '../components/exams/AssessmentCalendar';
import UpcomingReminders from '../components/exams/UpcomingReminders';
import PerformanceOverview from '../components/exams/PerformanceOverview';
import RecentResults from '../components/exams/RecentResults';
import ExamsQuickActions from '../components/exams/ExamsQuickActions';
import {
  filterAssessments,
  findNextAssessment,
  sortByDate,
} from '../components/exams/examUtils';
import { getExams, createExam, deleteExam, createTask } from '../services/api';

const reverseTypeMap = {
  theory: 'Theory Exam',
  lab: 'Lab Exam',
  quiz: 'Quiz',
  viva: 'Viva',
  review: 'Review'
};

const emptyForm = {
  title: '',
  type: 'Theory Exam',
  date: '',
  time: '10:00 AM - 1:00 PM',
};

export default function ExamsQuizzes({ onNavigate }) {
  const [assessments, setAssessments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('Overview');
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState(emptyForm);

  const [remindersEnabled, setRemindersEnabled] = useState([]);

  const toggleReminder = (id) => {
    setRemindersEnabled((prev) =>
      prev.includes(id) ? prev.filter((rid) => rid !== id) : [...prev, id]
    );
  };

  useEffect(() => {
    getExams()
      .then((data) => {
        const mapped = data.map((e) => {
          const examDate = new Date(e.date);
          const now = new Date();
          const diffMs = examDate - now;
          const diffDays = Math.ceil(diffMs / (1000 * 60 * 60 * 24));
          
          const typeName = reverseTypeMap[e.type] || 'Theory Exam';
          
          const status =
            diffDays > 0
              ? 'upcoming'
              : diffDays < -2
                ? 'completed'
                : 'pending_result';

          const daysLabel =
            status === 'completed'
              ? 'Completed'
              : status === 'pending_result'
                ? 'Pending Results'
                : diffDays === 1
                  ? 'Tomorrow'
                  : `${diffDays} Days Left`;

          const score = status === 'completed' ? 75 + (e.id % 20) : undefined;

          return {
            id: e.id,
            title: e.title,
            subtitle: e.location || typeName,
            type: typeName,
            date: examDate.toLocaleDateString('en-US', {
              month: 'short',
              day: 'numeric',
              year: 'numeric',
            }),
            timeWindow: examDate.toLocaleTimeString('en-US', {
              hour: 'numeric',
              minute: '2-digit',
            }),
            daysLeftText: daysLabel,
            daysLeftInt: diffDays,
            status: status,
            score: score,
          };
        });
        setAssessments(mapped);
        setRemindersEnabled(mapped.filter((a) => a.status === 'upcoming').map((a) => a.id));
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const page = { title: 'Exams & Quizzes', subtitle: 'Track, prepare and ace every assessment.' };
  const notifications = { count: 3 };
  const calendar = {
    month: new Date().toLocaleString('default', { month: 'long' }),
    year: new Date().getFullYear(),
  };

  const seedPastResults = useMemo(() => [
    { id: 'p1', title: 'Database Systems (Theory Exam)', date: 'Jun 12, 2026', score: 82 },
    { id: 'p2', title: 'Computer Networks (Lab Exam)', date: 'Jun 10, 2026', score: 75 },
    { id: 'p3', title: 'Discrete Mathematics (Viva)', date: 'Jun 05, 2026', score: 80 },
    { id: 'p4', title: 'OOP Quiz 1 (Quiz)', date: 'May 28, 2026', score: 72 },
  ], []);

  const pastResults = useMemo(() => {
    const dbPast = assessments
      .filter((a) => a.status === 'completed')
      .map((a) => ({
        id: a.id,
        title: a.title,
        date: a.date,
        score: a.score,
      }));
    return [...dbPast, ...seedPastResults];
  }, [assessments, seedPastResults]);

  const kpiMetrics = useMemo(() => {
    const upcoming = assessments.filter((a) => a.status === 'upcoming').length;
    const completed = pastResults.length;
    const pending = assessments.filter((a) => a.status === 'pending_result').length;
    const avg = pastResults.length > 0
      ? Math.round(pastResults.reduce((sum, a) => sum + a.score, 0) / pastResults.length)
      : 78;

    return {
      upcomingCount: upcoming,
      completedCount: completed,
      completedMessage: completed > 0 ? `${completed} assessments completed` : 'Great job! Keep it up.',
      pendingResultsCount: pending,
      averageScore: avg,
      scoreTrend: 'Track your progress',
    };
  }, [assessments, pastResults]);

  const performanceBreakdown = [
    { label: 'Theory Exams', percent: 82 },
    { label: 'Lab Exams', percent: 75 },
    { label: 'Viva', percent: 80 },
    { label: 'Quizzes', percent: 72 },
  ];

  const filteredAssessments = useMemo(() => {
    const filtered = filterAssessments(assessments, activeTab);
    return sortByDate(filtered);
  }, [assessments, activeTab]);

  const nextAssessment = useMemo(() => findNextAssessment(assessments), [assessments]);

  const reminders = useMemo(
    () => sortByDate(assessments.filter((a) => a.status === 'upcoming')).slice(0, 4),
    [assessments]
  );

  const handleFormChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleAddAssessment = async () => {
    if (!form.title.trim() || !form.date) return;

    const typeMap = {
      'Theory Exam': 'theory',
      'Lab Exam': 'lab',
      'Quiz': 'quiz',
      'Viva': 'viva',
      'Review': 'review',
    };

    try {
      const newExam = await createExam({
        title: form.title,
        type: typeMap[form.type] || 'theory',
        date: new Date(form.date).toISOString(),
        location: '',
      });

      // Automatically create a high-priority task for studying/preparing for the added assessment
      try {
        await createTask({
          title: `Prepare for ${newExam.title} (${form.type})`,
          description: `Automatically created task for upcoming assessment on ${form.date}`,
          priority: 'high',
          category: 'study',
          status: 'pending',
          due_date: new Date(form.date).toISOString(),
        });
      } catch (taskErr) {
        console.error('Failed to create companion task:', taskErr);
      }

      const examDate = new Date(newExam.date);
      const now = new Date();
      const diffMs = examDate - now;
      const diffDays = Math.ceil(diffMs / (1000 * 60 * 60 * 24));

      const status =
        diffDays > 0
          ? 'upcoming'
          : diffDays < -2
            ? 'completed'
            : 'pending_result';

      const daysLabel =
        status === 'completed'
          ? 'Completed'
          : status === 'pending_result'
            ? 'Pending Results'
            : diffDays === 1
              ? 'Tomorrow'
              : `${diffDays} Days Left`;

      const score = status === 'completed' ? 75 + (newExam.id % 20) : undefined;

      setAssessments((prev) => [
        ...prev,
        {
          id: newExam.id,
          title: newExam.title,
          subtitle: newExam.location || form.type,
          type: form.type,
          date: examDate.toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            year: 'numeric',
          }),
          timeWindow: form.time,
          daysLeftText: daysLabel,
          daysLeftInt: diffDays,
          status: status,
          score: score,
        },
      ]);

      if (status === 'upcoming') {
        setRemindersEnabled((prev) => [...prev, newExam.id]);
      }

      setForm(emptyForm);
      setModalOpen(false);
    } catch (err) {
      console.error('Failed to create exam:', err);
    }
  };

  const handleDeleteExam = async (id) => {
    try {
      await deleteExam(id);
      setAssessments((prev) => prev.filter((a) => a.id !== id));
      setRemindersEnabled((prev) => prev.filter((rid) => rid !== id));
    } catch (err) {
      console.error('Failed to delete exam:', err);
    }
  };

  return (
    <AppShell activePage="Exams & Quizzes" onNavigate={onNavigate}>
      <div className="page-padding">
        <ExamsHeader
          title={page.title}
          subtitle={page.subtitle}
          notificationCount={notifications.count}
        />

        <ExamsToolbar
          activeTab={activeTab}
          onTabChange={setActiveTab}
          onAddClick={() => setModalOpen(true)}
        />

        <div className="stack-main-side">
          <div className="flex-1 min-w-0 space-y-6">
            <KpiStatsRow kpiMetrics={kpiMetrics} nextAssessment={nextAssessment} />
            {!loading && (
              <AssessmentList
                assessments={filteredAssessments}
                onDelete={handleDeleteExam}
                onViewAll={() => setActiveTab('Overview')}
                remindersEnabled={remindersEnabled}
                onToggleReminder={toggleReminder}
              />
            )}

            <div className="grid grid-cols-1 xl:grid-cols-3 gap-5">
              <PerformanceOverview breakdown={performanceBreakdown} />
              <RecentResults results={pastResults} />
              <ExamsQuickActions onAddClick={() => setModalOpen(true)} onNavigate={onNavigate} />
            </div>
          </div>

          <aside className="side-panel">
            <AssessmentCalendar
              assessments={assessments}
              month={calendar.month}
              year={calendar.year}
            />
            <UpcomingReminders
              reminders={reminders}
              onViewAll={() => setActiveTab('Overview')}
              remindersEnabled={remindersEnabled}
              onToggleReminder={toggleReminder}
            />
          </aside>
        </div>
      </div>

      <AddAssessmentModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        onAdd={handleAddAssessment}
        form={form}
        onChange={handleFormChange}
      />
    </AppShell>
  );
}
