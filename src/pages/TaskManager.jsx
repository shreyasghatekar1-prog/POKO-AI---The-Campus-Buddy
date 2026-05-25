import { useMemo, useState } from 'react';
import AppShell from '../components/layout/AppShell';
import TasksHeader from '../components/tasks/TasksHeader';
import TasksViewControls from '../components/tasks/TasksViewControls';
import TaskInputBar from '../components/tasks/TaskInputBar';
import TaskFilters from '../components/tasks/TaskFilters';
import TaskList from '../components/tasks/TaskList';
import TodayPlanSummary from '../components/tasks/panel/TodayPlanSummary';
import TaskCategoriesChart from '../components/tasks/panel/TaskCategoriesChart';
import MonthlyOverview from '../components/tasks/panel/MonthlyOverview';
import TasksQuickActions from '../components/tasks/panel/TasksQuickActions';
import {
  deriveTaskStats,
  filterTasks,
  sortTasksByPriority,
} from '../components/tasks/taskUtils';

const taskManagerState = {
  page: {
    title: 'Tasks & Goals',
    subtitle: 'Plan your day, stay consistent, achieve your goals.',
  },
  notifications: { count: 3 },
  activeDate: 'May 24, 2024',
  totalStudyTime: '6h 30m',
  monthlyOverview: { month: 'May', year: 2024, highlightDay: 24 },
  taskItems: [
    {
      id: 1,
      title: 'DBMS – Normalization (Chapter 3)',
      subtitle: 'Database Management Systems',
      category: 'study',
      tag: 'Study',
      priority: 'high',
      time: '10:00 AM',
      isCompleted: true,
    },
    {
      id: 2,
      title: 'Solve OS Process Synchronization Problems',
      subtitle: 'Operating Systems',
      category: 'study',
      tag: 'Study',
      priority: 'medium',
      time: '1:00 PM',
      isCompleted: true,
    },
    {
      id: 3,
      title: 'Review DSA Arrays Notes',
      subtitle: 'Data Structures and Algorithms',
      category: 'study',
      tag: 'Study',
      priority: 'high',
      time: '3:00 PM',
      isCompleted: false,
    },
    {
      id: 4,
      title: 'C++ STL vectors vs lists (Practice)',
      subtitle: 'Data Structures and Algorithms',
      category: 'study',
      tag: 'Practice',
      priority: 'medium',
      time: '5:30 PM',
      isCompleted: false,
    },
    {
      id: 5,
      title: 'Gym Workout',
      subtitle: '',
      category: 'personal',
      tag: 'Personal',
      priority: 'low',
      time: '7:00 PM',
      isCompleted: false,
    },
    {
      id: 6,
      title: "Read 20 pages of 'Clean Code'",
      subtitle: '',
      category: 'personal',
      tag: 'Personal',
      priority: 'low',
      time: '8:30 PM',
      isCompleted: false,
    },
    {
      id: 7,
      title: 'Revise Discrete Mathematics Formulas',
      subtitle: 'Discrete Mathematics',
      category: 'study',
      tag: 'Study',
      priority: 'medium',
      time: '9:30 PM',
      isCompleted: false,
    },
    {
      id: 8,
      title: "Plan tomorrow's schedule",
      subtitle: '',
      category: 'other',
      tag: 'Other',
      priority: 'low',
      time: '10:00 PM',
      isCompleted: false,
    },
  ],
};

export default function TaskManager({ onNavigate }) {
  const { page, notifications, activeDate, totalStudyTime, monthlyOverview } =
    taskManagerState;

  const [taskItems, setTaskItems] = useState(taskManagerState.taskItems);
  const [primaryTab, setPrimaryTab] = useState('Tasks');
  const [planTab, setPlanTab] = useState('Daily Plan');
  const [activeFilter, setActiveFilter] = useState('all');

  const stats = useMemo(() => deriveTaskStats(taskItems), [taskItems]);

  const displayedTasks = useMemo(() => {
    const filtered = filterTasks(taskItems, activeFilter);
    return sortTasksByPriority(filtered);
  }, [taskItems, activeFilter]);

  const handleToggle = (id) => {
    setTaskItems((prev) =>
      prev.map((t) => (t.id === id ? { ...t, isCompleted: !t.isCompleted } : t))
    );
  };

  return (
    <AppShell activePage="Tasks & Goals" onNavigate={onNavigate}>
      <div className="p-8">
        <TasksHeader
          title={page.title}
          subtitle={page.subtitle}
          notificationCount={notifications.count}
        />

        <TasksViewControls
          primaryTab={primaryTab}
          onPrimaryTabChange={setPrimaryTab}
          planTab={planTab}
          onPlanTabChange={setPlanTab}
          activeDate={activeDate}
        />

        <div className="flex gap-6 min-h-0">
          <div className="flex-1 min-w-0">
            <TaskInputBar />
            <TaskFilters
              activeFilter={activeFilter}
              onFilterChange={setActiveFilter}
              categoryCounts={stats.categoryCounts}
              total={stats.total}
            />
            <TaskList tasks={displayedTasks} onToggle={handleToggle} />
          </div>

          <aside className="w-96 flex-shrink-0 space-y-6">
            <TodayPlanSummary
              stats={stats}
              totalStudyTime={totalStudyTime}
              onNavigate={onNavigate}
            />
            <TaskCategoriesChart categoryBreakdown={stats.categoryBreakdown} />
            <MonthlyOverview
              month={monthlyOverview.month}
              year={monthlyOverview.year}
              highlightDay={monthlyOverview.highlightDay}
            />
            <TasksQuickActions />
          </aside>
        </div>
      </div>
    </AppShell>
  );
}
