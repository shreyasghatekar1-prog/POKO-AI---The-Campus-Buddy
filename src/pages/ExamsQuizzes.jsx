import { useMemo, useState } from 'react';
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

const examsState = {
  page: {
    title: 'Exams & Quizzes',
    subtitle: 'Track, prepare and ace every assessment.',
  },
  notifications: { count: 3 },
  calendar: { month: 'May', year: 2024 },
  kpiMetrics: {
    upcomingCount: 8,
    completedCount: 12,
    completedMessage: 'Great job! Keep it up.',
    pendingResultsCount: 3,
    averageScore: 78,
    scoreTrend: '8% from last month',
  },
  performanceBreakdown: [
    { label: 'Theory Exams', percent: 82 },
    { label: 'Lab Exams', percent: 75 },
    { label: 'Viva', percent: 80 },
    { label: 'Quizzes', percent: 72 },
  ],
  assessments: [
    {
      id: 1,
      title: 'Data Structures and Algorithms',
      subtitle: 'Unit 2 – Trees and Graphs',
      type: 'Theory Exam',
      date: 'May 25, 2024',
      timeWindow: '10:00 AM - 1:00 PM',
      daysLeftText: '2 Days Left',
      daysLeftInt: 2,
      status: 'upcoming',
    },
    {
      id: 2,
      title: 'DBMS Lab Exam',
      subtitle: 'SQL Queries and Normalization',
      type: 'Lab Exam',
      date: 'May 22, 2024',
      timeWindow: '10:00 AM - 12:00 PM',
      daysLeftText: 'Tomorrow',
      daysLeftInt: 1,
      status: 'upcoming',
    },
    {
      id: 3,
      title: 'Operating Systems Viva',
      subtitle: 'Process Management',
      type: 'Viva',
      date: 'May 28, 2024',
      timeWindow: '2:00 PM - 4:00 PM',
      daysLeftText: '5 Days Left',
      daysLeftInt: 5,
      status: 'upcoming',
    },
    {
      id: 4,
      title: 'Computer Networks',
      subtitle: 'Unit 3 – Transport Layer',
      type: 'Theory Exam',
      date: 'Jun 2, 2024',
      timeWindow: '10:00 AM - 1:00 PM',
      daysLeftText: '10 Days Left',
      daysLeftInt: 10,
      status: 'upcoming',
    },
    {
      id: 5,
      title: 'DSA Lab Exam',
      subtitle: 'Implementations in C++',
      type: 'Lab Exam',
      date: 'Jun 5, 2024',
      timeWindow: '10:00 AM - 12:00 PM',
      daysLeftText: '13 Days Left',
      daysLeftInt: 13,
      status: 'upcoming',
    },
    {
      id: 6,
      title: 'DBMS Viva',
      subtitle: 'ER Diagrams and Transactions',
      type: 'Viva',
      date: 'Jun 7, 2024',
      timeWindow: '11:00 AM - 1:00 PM',
      daysLeftText: '15 Days Left',
      daysLeftInt: 15,
      status: 'upcoming',
    },
  ],
  pastResults: [
    { id: 'r1', title: 'DSA Unit 1 Exam', date: 'Apr 28, 2024', score: 85 },
    { id: 'r2', title: 'DBMS Lab Exam', date: 'Apr 20, 2024', score: 90 },
    { id: 'r3', title: 'OS Viva', date: 'Apr 18, 2024', score: 75 },
    { id: 'r4', title: 'CN Quiz 2', date: 'Apr 15, 2024', score: 68 },
  ],
};

const emptyForm = {
  title: '',
  type: 'Theory Exam',
  date: '',
  time: '10:00 AM - 1:00 PM',
};

export default function ExamsQuizzes({ onNavigate }) {
  const {
    page,
    notifications,
    calendar,
    kpiMetrics,
    performanceBreakdown,
    pastResults,
  } = examsState;

  const [assessments, setAssessments] = useState(examsState.assessments);
  const [activeTab, setActiveTab] = useState('Overview');
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState(emptyForm);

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

  const handleAddAssessment = () => {
    if (!form.title.trim() || !form.date) return;

    const newItem = {
      id: Date.now(),
      title: form.title,
      subtitle: 'New assessment',
      type: form.type,
      date: new Date(form.date).toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      }),
      timeWindow: form.time,
      daysLeftText: 'Scheduled',
      daysLeftInt: 30,
      status: 'upcoming',
    };

    setAssessments((prev) => [...prev, newItem]);
    setForm(emptyForm);
    setModalOpen(false);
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

            <AssessmentList assessments={filteredAssessments} />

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
