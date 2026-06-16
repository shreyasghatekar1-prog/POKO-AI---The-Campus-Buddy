import { useMemo, useState, useEffect } from 'react';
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
import { getTasks, updateTask, createTask, deleteTask } from '../services/api';

export default function TaskManager({ onNavigate }) {
  const [taskItems, setTaskItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [primaryTab, setPrimaryTab] = useState('Tasks');
  const [planTab, setPlanTab] = useState('Daily Plan');
  const [activeFilter, setActiveFilter] = useState('all');

  useEffect(() => {
    getTasks()
      .then((data) => {
        setTaskItems(
          data.map((t) => ({
            id: t.id,
            title: t.title,
            subtitle: t.description || '',
            category: 'study',
            tag: 'Study',
            priority: t.priority,
            time: t.due_date
              ? new Date(t.due_date).toLocaleTimeString('en-US', {
                  hour: 'numeric',
                  minute: '2-digit',
                })
              : '',
            isCompleted: t.status === 'completed',
            due_date: t.due_date,
          }))
        );
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const handleToggle = async (id) => {
    const task = taskItems.find((t) => t.id === id);
    if (!task) return;
    const newStatus = task.isCompleted ? 'pending' : 'completed';
    try {
      await updateTask(id, { status: newStatus });
      setTaskItems((prev) =>
        prev.map((t) => (t.id === id ? { ...t, isCompleted: !t.isCompleted } : t))
      );
    } catch (err) {
      console.error('Failed to update task:', err);
    }
  };

  const handleAddTask = async (taskData) => {
    try {
      const t = await createTask({
        title: taskData.title,
        description: '',
        priority: taskData.priority,
        status: 'pending',
        due_date: taskData.dueDate,
      });

      setTaskItems((prev) => [
        ...prev,
        {
          id: t.id,
          title: t.title,
          subtitle: t.description || '',
          category: 'study',
          tag: 'Study',
          priority: t.priority,
          time: t.due_date
            ? new Date(t.due_date).toLocaleTimeString('en-US', {
                hour: 'numeric',
                minute: '2-digit',
              })
            : '',
          isCompleted: t.status === 'completed',
          due_date: t.due_date,
        },
      ]);
    } catch (err) {
      console.error('Failed to create task:', err);
    }
  };

  const handleDeleteTask = async (id) => {
    try {
      await deleteTask(id);
      setTaskItems((prev) => prev.filter((t) => t.id !== id));
    } catch (err) {
      console.error('Failed to delete task:', err);
    }
  };

  const stats = useMemo(() => deriveTaskStats(taskItems), [taskItems]);

  const displayedTasks = useMemo(() => {
    const filtered = filterTasks(taskItems, activeFilter);
    return sortTasksByPriority(filtered);
  }, [taskItems, activeFilter]);

  const page = {
    title: 'Tasks & Goals',
    subtitle: 'Plan your day, stay consistent, achieve your goals.',
  };

  const notifications = { count: 3 };
  const activeDate = new Date().toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });
  const totalStudyTime = `${stats.completed} completed`;
  const monthlyOverview = {
    month: new Date().toLocaleString('default', { month: 'long' }),
    year: new Date().getFullYear(),
    highlightDay: new Date().getDate(),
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
            <TaskInputBar onAddTask={handleAddTask} />
            <TaskFilters
              activeFilter={activeFilter}
              onFilterChange={setActiveFilter}
              categoryCounts={stats.categoryCounts}
              total={stats.total}
            />
            {!loading && (
              <TaskList tasks={displayedTasks} onToggle={handleToggle} onDelete={handleDeleteTask} />
            )}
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
