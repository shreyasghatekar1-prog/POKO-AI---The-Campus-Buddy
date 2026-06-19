
import { useEffect, useState } from 'react';
import { Bell, Search } from 'lucide-react';
import MobileTopBar from '../components/layout/MobileTopBar';
import SidebarDrawer from '../components/layout/SidebarDrawer';
import MainSidebar from '../components/layout/MainSidebar';

import HeroSearch from '../components/center-grid/HeroSearch';
import Sparklines from '../components/center-grid/Sparklines';
import RecentChats from '../components/center-grid/RecentChats';
import ContinueLearning from '../components/center-grid/ContinueLearning';
import StudyOverview from '../components/center-grid/StudyOverview';
import ClassAttendance from '../components/center-grid/ClassAttendance';
import TodaysPlan from '../components/right-panel/TodaysPlan';
import Deadlines from '../components/right-panel/Deadlines';
import StudyGoal from '../components/right-panel/StudyGoal';
import QuickActions from '../components/right-panel/QuickActions';
import Input from '../components/ui/Input';

import Toast from '../components/ui/Toast';
import {
  addStudyHours,
  advanceCourse,
  clearNotifications,
  cycleClassAttendance,
  cycleDeadline,
  fetchDashboard,
  logMetric,
  runQuickAction,
  togglePlanTask,
  updateStudyOverview,
} from '../api/dashboard';
import { navigateToChat, navigateToChatUpload } from '../utils/chatPrompt';

function DashboardShell({ children, onNavigate, currentUser, sidebarOpen, setSidebarOpen }) {
  return (
    <div className="flex h-[100dvh] w-full overflow-hidden bg-[#070913] text-white font-sans">
      <MobileTopBar title="Dashboard" onMenuClick={() => setSidebarOpen(true)} />
      <SidebarDrawer open={sidebarOpen} onClose={() => setSidebarOpen(false)}>
        <MainSidebar
          activePage="Dashboard"
          onNavigate={onNavigate}
          onNavClick={() => setSidebarOpen(false)}
          currentUser={currentUser}
        />
      </SidebarDrawer>
      {children}
    </div>
  );
}

function CenteredStatus({ title, detail, onRetry }) {
  return (
    <div className="flex-1 flex items-center justify-center p-8">
      <div className="max-w-md text-center space-y-3">
        <p className="text-lg font-semibold text-white">{title}</p>
        <p className="text-sm text-slate-400 whitespace-pre-line">{detail}</p>
        {onRetry && (
          <button
            type="button"
            onClick={onRetry}
            className="px-4 py-2 rounded-xl bg-[#5b21b6] hover:bg-[#6d28d9] text-sm font-medium transition-colors"
          >
            Retry
          </button>
        )}

      </div>
    </div>
  );
}


function patchDashboard(prev, partial) {
  return { ...prev, ...partial };
}

export default function Dashboard({ onNavigate }) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [toast, setToast] = useState('');
  const [updatingClassId, setUpdatingClassId] = useState(null);
  const [loggingMetric, setLoggingMetric] = useState(false);
  const [togglingTaskId, setTogglingTaskId] = useState(null);
  const [advancingCourseId, setAdvancingCourseId] = useState(null);
  const [cyclingDeadlineId, setCyclingDeadlineId] = useState(null);
  const [addingHours, setAddingHours] = useState(false);
  const [activeQuickAction, setActiveQuickAction] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 4000);
  };

  const loadDashboard = () => {
    setLoading(true);
    setError(null);
    fetchDashboard()
      .then(setData)
      .catch((err) => setError(err.message ?? 'Failed to load dashboard'))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadDashboard();
  }, []);

  if (loading) {
    return (
      <DashboardShell
        onNavigate={onNavigate}
        sidebarOpen={sidebarOpen}
        setSidebarOpen={setSidebarOpen}
      >
        <div className="flex flex-1 flex-col min-w-0 pt-14 lg:pt-0">
          <CenteredStatus title="Loading your dashboard..." detail="Fetching data from the API." />
        </div>
      </DashboardShell>
    );
  }

  if (error || !data) {
    return (
      <DashboardShell
        onNavigate={onNavigate}
        sidebarOpen={sidebarOpen}
        setSidebarOpen={setSidebarOpen}
      >
        <div className="flex flex-1 flex-col min-w-0 pt-14 lg:pt-0">
          <CenteredStatus
            title="Could not load dashboard"
            detail={error ?? 'No data returned.'}
            onRetry={loadDashboard}
          />
        </div>
      </DashboardShell>
    );
  }

  const {
    currentUser,
    greeting,
    notifications,
    studyStreak,
    hoursStudied,
    topicsCovered,
    quizzesTaken,
    hero,
    recentChats,
    continueLearning,
    studyOverview,
    todaysPlan,
    deadlines,
    studyGoal,
    attendance,
    quickActions,
  } = data;


  const metrics = [studyStreak, hoursStudied, topicsCovered, quizzesTaken];

  const handleCycleAttendance = async (classId) => {
    setUpdatingClassId(classId);
    try {
      const { attendance: updated } = await cycleClassAttendance(classId);
      setData((prev) => patchDashboard(prev, { attendance: updated }));
    } catch (err) {
      showToast(err.message);
    } finally {
      setUpdatingClassId(null);
    }
  };

  const handleLogMetric = async (metricLabel) => {
    setLoggingMetric(true);
    try {
      const result = await logMetric(metricLabel);
      setData((prev) => patchDashboard(prev, result));
      showToast(`${metricLabel} updated`);
    } catch (err) {
      showToast(err.message);
    } finally {
      setLoggingMetric(false);
    }
  };

  const handleToggleTask = async (taskId) => {
    setTogglingTaskId(taskId);
    try {
      const { todaysPlan: updated } = await togglePlanTask(taskId);
      setData((prev) => patchDashboard(prev, { todaysPlan: updated }));
    } catch (err) {
      showToast(err.message);
    } finally {
      setTogglingTaskId(null);
    }
  };

  const handleAdvanceCourse = async (courseId) => {
    setAdvancingCourseId(courseId);
    try {
      const { continueLearning: updated } = await advanceCourse(courseId);
      setData((prev) => patchDashboard(prev, { continueLearning: updated }));
    } catch (err) {
      showToast(err.message);
    } finally {
      setAdvancingCourseId(null);
    }
  };

  const handleCycleDeadline = async (deadlineId) => {
    setCyclingDeadlineId(deadlineId);
    try {
      const { deadlines: updated } = await cycleDeadline(deadlineId);
      setData((prev) => patchDashboard(prev, { deadlines: updated }));
    } catch (err) {
      showToast(err.message);
    } finally {
      setCyclingDeadlineId(null);
    }
  };

  const handleAddHours = async () => {
    setAddingHours(true);
    try {
      const { studyGoal: updated } = await addStudyHours(1);
      setData((prev) => patchDashboard(prev, { studyGoal: updated }));
      showToast('Study hour logged');
    } catch (err) {
      showToast(err.message);
    } finally {
      setAddingHours(false);
    }
  };

  const handleClearNotifications = async () => {
    try {
      const { notifications: updated } = await clearNotifications();
      setData((prev) => patchDashboard(prev, { notifications: updated }));
      showToast('Notifications cleared');
    } catch (err) {
      showToast(err.message);
    }
  };

  const handleStudyOverview = async (tab, subject) => {
    try {
      const { studyOverview: updated } = await updateStudyOverview(tab, subject);
      setData((prev) => patchDashboard(prev, { studyOverview: updated }));
    } catch (err) {
      showToast(err.message);
    }
  };

  const handleQuickAction = async (label) => {
    if (label === 'Upload Notes') {
      navigateToChatUpload(onNavigate);
      showToast('Opening Chat — pick a file to upload');
      return;
    }

    setActiveQuickAction(label);
    try {
      const { toast: msg, chatPrompt } = await runQuickAction(label);
      showToast(msg);
      navigateToChat(onNavigate, chatPrompt);
    } catch (err) {
      showToast(err.message);
    } finally {
      setActiveQuickAction(null);
    }
  };

  return (

    <DashboardShell
      onNavigate={onNavigate}
      currentUser={currentUser}
      sidebarOpen={sidebarOpen}
      setSidebarOpen={setSidebarOpen}
    >
      <div className="flex flex-1 flex-col xl:flex-row min-w-0 w-full pt-14 lg:pt-0">
        <main className="flex-1 overflow-y-auto page-padding space-y-5 sm:space-y-6 min-w-0">
          <div className="page-header">
            <div className="min-w-0">
              <h1 className="text-2xl sm:text-3xl font-bold text-white">

                {`Good morning, ${currentUser.firstName}! 👋`}
              </h1>
              <p className="text-slate-400 text-sm mt-1">{greeting.subtitle}</p>
            </div>

            <div className="page-header-actions">
              <Input
                placeholder="Search anything..."
                icon={Search}
                className="w-full sm:w-56"
              />

              <button
                type="button"
                onClick={handleClearNotifications}
                className="relative w-10 h-10 rounded-xl bg-[#0d1222] border border-slate-800/60 flex items-center justify-center hover:border-indigo-500/30 transition-colors"
                title="Clear notifications"
              >
                <Bell className="w-4 h-4 text-slate-400" />
                {notifications.count > 0 && (
                  <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-red-500 text-[10px] font-bold flex items-center justify-center">
                    {notifications.count}
                  </span>
                )}
              </button>
            </div>
          </div>


          <HeroSearch hero={hero} onNavigate={onNavigate} />
          <Sparklines
            metrics={metrics}
            onLogMetric={handleLogMetric}
            loggingMetric={loggingMetric}
          />
          <ClassAttendance
            attendance={attendance}
            onCycleStatus={handleCycleAttendance}
            updatingClassId={updatingClassId}
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <RecentChats chats={recentChats} onNavigate={onNavigate} />
            <ContinueLearning
              courses={continueLearning}
              onAdvance={handleAdvanceCourse}
              advancingId={advancingCourseId}
            />
          </div>

          <StudyOverview
            data={studyOverview}
            onTabChange={(tab) => handleStudyOverview(tab, null)}
            onSubjectFocus={(subject) => handleStudyOverview(null, subject)}
          />
        </main>

        <aside className="side-panel page-padding xl:py-8 border-t xl:border-t-0 xl:border-l border-slate-900/60 overflow-y-auto">
          <TodaysPlan
            plan={todaysPlan}
            onToggleTask={handleToggleTask}
            togglingTaskId={togglingTaskId}
          />
          <Deadlines
            deadlines={deadlines}
            onCycle={handleCycleDeadline}
            cyclingId={cyclingDeadlineId}
          />
          <StudyGoal goal={studyGoal} onAddHours={handleAddHours} addingHours={addingHours} />
          <QuickActions
            actions={quickActions}
            onAction={handleQuickAction}
            activeLabel={activeQuickAction}
          />
        </aside>
      </div>

      <Toast message={toast} onDismiss={() => setToast('')} />
    </DashboardShell>

  );
}
