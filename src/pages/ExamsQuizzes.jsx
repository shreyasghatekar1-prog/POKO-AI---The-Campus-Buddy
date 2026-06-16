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
import { getExams, createExam, deleteExam } from '../services/api';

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

  useEffect(() => {
    getExams()
      .then((data) => {
        setAssessments(
          data.map((e) => {
            const examDate = new Date(e.date);
            const now = new Date();
            const diffMs = examDate - now;
            const diffDays = Math.ceil(diffMs / (1000 * 60 * 60 * 24));
            const daysLabel =
              diffDays <= 0
                ? 'Today'
                : diffDays === 1
                  ? 'Tomorrow'
                  : `${diffDays} Days Left`;
            return {
              id: e.id,
              title: e.title,
              subtitle: e.location || e.type.charAt(0).toUpperCase() + e.type.slice(1),
              type: e.type.charAt(0).toUpperCase() + e.type.slice(1) + ' Exam',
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
              status: diffDays <= 0 ? 'ongoing' : 'upcoming',
            };
          })
        );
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
  const kpiMetrics = {
    upcomingCount: assessments.filter((a) => a.status === 'upcoming').length,
    completedCount: 0,
    completedMessage: 'Great job! Keep it up.',
    pendingResultsCount: 0,
    averageScore: 78,
    scoreTrend: 'Track your progress',
  };
  const performanceBreakdown = [
    { label: 'Theory Exams', percent: 82 },
    { label: 'Lab Exams', percent: 75 },
    { label: 'Viva', percent: 80 },
    { label: 'Quizzes', percent: 72 },
  ];
  const pastResults = [];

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

      const examDate = new Date(newExam.date);
      const now = new Date();
      const diffMs = examDate - now;
      const diffDays = Math.ceil(diffMs / (1000 * 60 * 60 * 24));

      setAssessments((prev) => [
        ...prev,
        {
          id: newExam.id,
          title: newExam.title,
          subtitle: newExam.location || 'New assessment',
          type: form.type,
          date: examDate.toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            year: 'numeric',
          }),
          timeWindow: form.time,
          daysLeftText: diffDays <= 0 ? 'Today' : `${diffDays} Days Left`,
          daysLeftInt: diffDays,
          status: 'upcoming',
        },
      ]);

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
    } catch (err) {
      console.error('Failed to delete exam:', err);
    }
  };

  return (
    <AppShell activePage="Exams & Quizzes" onNavigate={onNavigate}>
      <div className="p-8">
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

        <div className="flex gap-6 min-h-0">
          <div className="flex-1 min-w-0 space-y-6">
            <KpiStatsRow kpiMetrics={kpiMetrics} nextAssessment={nextAssessment} />
            {!loading && <AssessmentList assessments={filteredAssessments} onDelete={handleDeleteExam} />}

            <div className="grid grid-cols-1 xl:grid-cols-3 gap-5">
              <PerformanceOverview breakdown={performanceBreakdown} />
              <RecentResults results={pastResults} />
              <ExamsQuickActions onAddClick={() => setModalOpen(true)} />
            </div>
          </div>

          <aside className="w-96 flex-shrink-0 space-y-6">
            <AssessmentCalendar
              assessments={assessments}
              month={calendar.month}
              year={calendar.year}
            />
            <UpcomingReminders reminders={reminders} />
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
