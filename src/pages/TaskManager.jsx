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
import GoalInputBar from '../components/tasks/GoalInputBar';
import GoalList from '../components/tasks/GoalList';
import GoalAnalytics from '../components/tasks/panel/GoalAnalytics';

import {
  getTasks,
  updateTask,
  createTask,
  deleteTask,
  getGoals,
  createGoal,
  updateGoal,
  deleteGoal,
} from '../services/api';

const isSameDay = (d1, d2) => {
  return (
    d1.getFullYear() === d2.getFullYear() &&
    d1.getMonth() === d2.getMonth() &&
    d1.getDate() === d2.getDate()
  );
};

const isSameMonth = (d1, d2) => {
  return d1.getFullYear() === d2.getFullYear() && d1.getMonth() === d2.getMonth();
};

const sortTasks = (tasks, sortBy) => {
  const priorityOrder = { high: 0, medium: 1, low: 2 };
  return [...tasks].sort((a, b) => {
    if (sortBy === 'priority') {
      return priorityOrder[a.priority] - priorityOrder[b.priority];
    }
    if (sortBy === 'due_date') {
      if (!a.due_date) return 1;
      if (!b.due_date) return -1;
      return new Date(a.due_date) - new Date(b.due_date);
    }
    if (sortBy === 'status') {
      if (a.isCompleted && !b.isCompleted) return 1;
      if (!a.isCompleted && b.isCompleted) return -1;
      return 0;
    }
    if (sortBy === 'newest') {
      return String(b.id).localeCompare(String(a.id), undefined, { numeric: true });
    }
    if (sortBy === 'oldest') {
      return String(a.id).localeCompare(String(b.id), undefined, { numeric: true });
    }
    return 0;
  });
};

const mapTaskItem = (t) => ({
  id: t.id,
  title: t.title,
  subtitle: t.description || '',
  category: t.category || 'other',
  priority: t.priority,
  time: t.due_date
    ? new Date(t.due_date).toLocaleTimeString('en-US', {
        hour: 'numeric',
        minute: '2-digit',
      })
    : 'Scheduled',
  isCompleted: t.status === 'completed',
  due_date: t.due_date,
});

export default function TaskManager({ onNavigate }) {
  const [taskItems, setTaskItems] = useState([]);
  const [goalsList, setGoalsList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  const [primaryTab, setPrimaryTab] = useState('Tasks');
  const [planTab, setPlanTab] = useState('Daily Plan');
  const [activeFilter, setActiveFilter] = useState('all');
  const [sortBy, setSortBy] = useState('priority');
  const [currentDate, setCurrentDate] = useState(new Date());

  const loadData = () => {
    setLoading(true);
    setError(null);
    Promise.all([getTasks(), getGoals()])
      .then(([tasksData, goalsData]) => {
        setTaskItems(tasksData.map(mapTaskItem));
        setGoalsList(goalsData);
      })
      .catch((err) => {
        console.error(err);
        setError('Failed to retrieve tasks and goals data from database.');
      })
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadData();
  }, []);

  // Expose Voice Assistant methods
  useEffect(() => {
    window.pokoTaskSystem = {
      getTodayTasks: () => {
        const todayStr = new Date().toDateString();
        return taskItems.filter(
          (t) => t.due_date && new Date(t.due_date).toDateString() === todayStr
        );
      },
      getPendingTasks: () => {
        return taskItems.filter((t) => !t.isCompleted);
      },
      getHighPriorityTasks: () => {
        return taskItems.filter((t) => t.priority === 'high' && !t.isCompleted);
      },
    };
    return () => {
      delete window.pokoTaskSystem;
    };
  }, [taskItems]);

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
      alert('Error updating task: ' + err.message);
    }
  };

  const handleAddTask = async (taskData) => {
    try {
      const dueDate = taskData.dueDate || currentDate.toISOString();
      const t = await createTask({
        title: taskData.title,
        description: '',
        priority: taskData.priority,
        category: taskData.category,
        status: 'pending',
        due_date: dueDate,
      });

      setTaskItems((prev) => [...prev, mapTaskItem(t)]);
    } catch (err) {
      console.error('Failed to create task:', err);
      alert('Error creating task: ' + err.message);
    }
  };

  const handleUpdateTask = async (id, updatedFields) => {
    try {
      const t = await updateTask(id, {
        title: updatedFields.title,
        priority: updatedFields.priority,
        category: updatedFields.category,
        due_date: updatedFields.due_date,
      });
      setTaskItems((prev) => prev.map((item) => (item.id === id ? mapTaskItem(t) : item)));
    } catch (err) {
      console.error('Failed to update task:', err);
      alert('Error updating task: ' + err.message);
    }
  };

  const handleDeleteTask = async (id) => {
    try {
      await deleteTask(id);
      setTaskItems((prev) => prev.filter((t) => t.id !== id));
    } catch (err) {
      console.error('Failed to delete task:', err);
      alert('Error deleting task: ' + err.message);
    }
  };

  // Goals Action Handlers
  const handleAddGoal = async (goalData) => {
    try {
      const g = await createGoal(goalData);
      setGoalsList((prev) => [...prev, g]);
    } catch (err) {
      console.error('Failed to create goal:', err);
      alert('Error creating goal: ' + err.message);
    }
  };

  const handleUpdateGoal = async (id, updatedFields) => {
    try {
      const g = await updateGoal(id, updatedFields);
      setGoalsList((prev) => prev.map((item) => (item.id === id ? g : item)));
    } catch (err) {
      console.error('Failed to update goal:', err);
      alert('Error updating goal: ' + err.message);
    }
  };

  const handleDeleteGoal = async (id) => {
    try {
      await deleteGoal(id);
      setGoalsList((prev) => prev.filter((g) => g.id !== id));
    } catch (err) {
      console.error('Failed to delete goal:', err);
      alert('Error deleting goal: ' + err.message);
    }
  };

  // Filter Tasks by planTab (day or month match)
  const filteredPlanTasks = useMemo(() => {
    return taskItems.filter((t) => {
      if (!t.due_date) return false;
      const tDate = new Date(t.due_date);
      if (planTab === 'Daily Plan') {
        return isSameDay(tDate, currentDate);
      } else {
        return isSameMonth(tDate, currentDate);
      }
    });
  }, [taskItems, planTab, currentDate]);

  // Apply activeFilter and sorting on the plan tasks
  const displayedTasks = useMemo(() => {
    let filtered = filteredPlanTasks;
    if (activeFilter !== 'all') {
      filtered = filtered.filter((t) => t.category === activeFilter);
    }
    return sortTasks(filtered, sortBy);
  }, [filteredPlanTasks, activeFilter, sortBy]);

  // Derived Task Statistics
  const stats = useMemo(() => {
    const total = filteredPlanTasks.length;
    const completed = filteredPlanTasks.filter((t) => t.isCompleted).length;
    const pending = total - completed;
    const completionPercent = total > 0 ? Math.round((completed / total) * 100) : 0;

    const categoryCounts = { study: 0, personal: 0, other: 0 };
    filteredPlanTasks.forEach((t) => {
      if (categoryCounts[t.category] !== undefined) {
        categoryCounts[t.category] += 1;
      }
    });

    const categoryBreakdown = Object.entries(categoryCounts).map(([key, count]) => ({
      category: key,
      count,
      percent: total > 0 ? Math.round((count / total) * 100) : 0,
    }));

    return {
      total,
      completed,
      pending,
      completionPercent,
      categoryCounts,
      categoryBreakdown,
    };
  }, [filteredPlanTasks]);

  // Date Navigation handlers
  const handlePrevDate = () => {
    setCurrentDate((prev) => {
      const nextDate = new Date(prev);
      if (planTab === 'Daily Plan') {
        nextDate.setDate(nextDate.getDate() - 1);
      } else {
        nextDate.setMonth(nextDate.getMonth() - 1);
      }
      return nextDate;
    });
  };

  const handleNextDate = () => {
    setCurrentDate((prev) => {
      const nextDate = new Date(prev);
      if (planTab === 'Daily Plan') {
        nextDate.setDate(nextDate.getDate() + 1);
      } else {
        nextDate.setMonth(nextDate.getMonth() + 1);
      }
      return nextDate;
    });
  };

  const handleSelectDate = (date) => {
    setCurrentDate(date);
    setPlanTab('Daily Plan');
  };

  // Header Details
  const page = {
    title: 'Tasks & Goals',
    subtitle: 'Plan your day, stay consistent, achieve your goals.',
  };

  const activeDateString = useMemo(() => {
    if (planTab === 'Daily Plan') {
      return currentDate.toLocaleDateString('en-US', {
        month: 'long',
        day: 'numeric',
        year: 'numeric',
      });
    } else {
      return currentDate.toLocaleDateString('en-US', {
        month: 'long',
        year: 'numeric',
      });
    }
  }, [currentDate, planTab]);

  const totalStudyTime = `${stats.completed} completed`;

  if (loading) {
    return (
      <AppShell activePage="Tasks & Goals" onNavigate={onNavigate}>
        <div className="page-padding flex flex-col items-center justify-center h-[50vh]">
          <div className="animate-spin w-8 h-8 border-4 border-indigo-500 border-t-transparent rounded-full mb-4 animate-pulse" />
          <p className="text-slate-400 text-sm">Loading tasks & goals...</p>
        </div>
      </AppShell>
    );
  }

  if (error) {
    return (
      <AppShell activePage="Tasks & Goals" onNavigate={onNavigate}>
        <div className="page-padding flex flex-col items-center justify-center h-[50vh] text-center max-w-md mx-auto">
          <p className="text-red-400 font-semibold mb-2">Database Connection Error</p>
          <p className="text-slate-400 text-xs mb-4">{error}</p>
          <button
            onClick={loadData}
            className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-semibold transition-colors"
          >
            Retry Connection
          </button>
        </div>
      </AppShell>
    );
  }

  return (
    <AppShell activePage="Tasks & Goals" onNavigate={onNavigate}>
      <div className="page-padding">
        <TasksHeader
          title={page.title}
          subtitle={page.subtitle}
          notificationCount={3}
        />

        <TasksViewControls
          primaryTab={primaryTab}
          onPrimaryTabChange={setPrimaryTab}
          planTab={planTab}
          onPlanTabChange={setPlanTab}
          activeDate={activeDateString}
          onPrev={handlePrevDate}
          onNext={handleNextDate}
        />

        <div className="stack-main-side">
          <div className="flex-1 min-w-0">
            {primaryTab === 'Tasks' ? (
              <>
                <TaskInputBar onAddTask={handleAddTask} />
                <TaskFilters
                  activeFilter={activeFilter}
                  onFilterChange={setActiveFilter}
                  categoryCounts={stats.categoryCounts}
                  total={stats.total}
                  sortBy={sortBy}
                  onSortChange={setSortBy}
                />
                {displayedTasks.length === 0 ? (
                  <div className="flex flex-col items-center justify-center p-8 bg-[#0d1222]/10 border border-dashed border-slate-800 rounded-2xl text-center">
                    <p className="text-sm text-slate-500">No tasks found for the selected filters.</p>
                  </div>
                ) : (
                  <TaskList
                    tasks={displayedTasks}
                    onToggle={handleToggle}
                    onDelete={handleDeleteTask}
                    onUpdate={handleUpdateTask}
                  />
                )}
              </>
            ) : (
              <>
                <GoalInputBar onAddGoal={handleAddGoal} />
                <GoalList
                  goals={goalsList}
                  onUpdateGoal={handleUpdateGoal}
                  onDeleteGoal={handleDeleteGoal}
                />
              </>
            )}
          </div>

          <aside className="side-panel">
            {primaryTab === 'Tasks' ? (
              <>
                <TodayPlanSummary
                  stats={stats}
                  totalStudyTime={totalStudyTime}
                  onNavigate={onNavigate}
                />
                <TaskCategoriesChart categoryBreakdown={stats.categoryBreakdown} />
                <MonthlyOverview
                  tasks={taskItems}
                  currentDate={currentDate}
                  onSelectDate={handleSelectDate}
                />
                <TasksQuickActions />
              </>
            ) : (
              <>
                <GoalAnalytics
                  goals={goalsList}
                  onNavigate={onNavigate}
                />
                <TasksQuickActions />
              </>
            )}
          </aside>
        </div>
      </div>
    </AppShell>
  );
}
