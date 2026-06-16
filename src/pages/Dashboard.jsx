import { useState, useEffect } from 'react';
import { Bell, Bot, Search } from 'lucide-react';
import Navigation from '../components/sidebar/Navigation';
import UserProfile from '../components/sidebar/UserProfile';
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
import { getNavItems } from '../constants/navItems';
import { getDashboard, getUser, getCourses } from '../services/api';

export default function Dashboard({ onNavigate }) {
  const [user, setUser] = useState(null);
  const [dashboardData, setDashboardData] = useState(null);
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      try {
        const [dash, userData, courseData] = await Promise.all([
          getDashboard(),
          getUser(1),
          getCourses(),
        ]);
        setDashboardData(dash);
        setUser(userData);
        setCourses(courseData);
      } catch (err) {
        console.error('Failed to load dashboard:', err);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  const currentUser = user
    ? {
        name: user.name,
        firstName: user.name.split(' ')[0],
        major: user.branch || 'Computer Science',
        avatarUrl: '',
      }
    : { name: 'Aryan Verma', firstName: 'Aryan', major: 'Computer Science', avatarUrl: '' };

  const greeting = { subtitle: 'Ready to learn something amazing today?' };
  const notifications = { count: 3 };

  const todayTasks = dashboardData?.today_tasks || [];
  const upcomingExams = dashboardData?.upcoming_exams || [];
  const goals = dashboardData?.goals || [];
  const dbCourses = dashboardData?.active_courses || courses;

  const completedToday = todayTasks.filter((t) => t.status === 'completed').length;
  const totalToday = todayTasks.length;
  const completionPercent = totalToday > 0 ? Math.round((completedToday / totalToday) * 100) : 0;

  const todaysPlan = {
    completionPercent,
    tasks: todayTasks.map((t) => ({
      title: t.title,
      time: t.due_date
        ? new Date(t.due_date).toLocaleTimeString('en-US', {
            hour: 'numeric',
            minute: '2-digit',
          })
        : 'Scheduled',
      completed: t.status === 'completed',
    })),
  };

  const deadlines = upcomingExams.map((e) => {
    const examDate = new Date(e.date);
    const now = new Date();
    const diffMs = examDate - now;
    const diffDays = Math.ceil(diffMs / (1000 * 60 * 60 * 24));
    const daysLabel = diffDays <= 0 ? 'Today' : `${diffDays} Day${diffDays > 1 ? 's' : ''} Left`;
    const urgency = diffDays <= 2 ? 'red' : diffDays <= 5 ? 'amber' : 'green';
    return {
      title: e.title,
      date: examDate.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      }),
      daysLeftLabel: daysLabel,
      urgency,
    };
  });

  const studyGoal = goals.length > 0
    ? {
        current: goals[0].current_value,
        target: goals[0].target_value,
        message: "You're doing great! Keep pushing forward. 💪",
      }
    : { current: 128, target: 200, message: "You're doing great! Keep pushing forward. 💪" };

  const continueLearning = dbCourses.map((c) => ({
    name: c.course_code || c.course_name.substring(0, 8),
    topic: c.course_name,
    percent: c.progress,
  }));

  const navItems = getNavItems('Dashboard');

  const studyStreak = {
    label: 'Study Streak',
    value: `${todayTasks.filter((t) => t.status === 'completed').length} Tasks`,
    subtitle: 'Today',
    history: [1, 2, 4, 3, 5, 4, totalToday || 7],
    chartType: 'area',
  };

  const hoursStudied = {
    label: 'Today\'s Tasks',
    value: `${totalToday}`,
    subtitle: 'Scheduled',
    history: [totalToday || 0],
    chartType: 'bar',
  };

  const topicsCovered = {
    label: 'Courses Enrolled',
    value: dbCourses.length,
    subtitle: 'Active',
    history: [dbCourses.length || 0],
    chartType: 'area',
  };

  const quizzesTaken = {
    label: 'Upcoming Exams',
    value: upcomingExams.length,
    subtitle: 'Scheduled',
    history: [upcomingExams.length || 0],
    chartType: 'area',
  };

  const hero = {
    title: 'How can I help you today?',
    subtitle: 'Ask me anything about your studies, assignments, or exams.',
    placeholder: 'Ask Poko AI anything...',
    pills: [
      'Explain Quantum Computing',
      'Study Plan for DSA',
      'Summarize this PDF',
      'Help with Code',
    ],
  };

  const recentChats = [
    { title: 'Explain dynamic programming...', relativeTime: '2 hours ago' },
    { title: 'Difference between AI, ML...', relativeTime: '5 hours ago' },
    { title: 'DBMS normalization types', relativeTime: 'Yesterday' },
    { title: 'OS scheduling algorithms', relativeTime: '2 days ago' },
  ];

  const studyOverview = {
    distribution: dbCourses.slice(0, 4).map((c) => ({
      name: c.course_code || c.course_name,
      value: c.progress || 10,
    })),
    weeklyHours: [
      { day: 'Mon', hours: 1.2 },
      { day: 'Tue', hours: 2.0 },
      { day: 'Wed', hours: 1.5 },
      { day: 'Thu', hours: 2.8 },
      { day: 'Fri', hours: 2.2 },
      { day: 'Sat', hours: 4.2 },
      { day: 'Sun', hours: 1.0 },
    ],
    preferredTime: [
      { hour: '6 AM', activity: 0.1 },
      { hour: '8 AM', activity: 0.3 },
      { hour: '10 AM', activity: 0.5 },
      { hour: '12 PM', activity: 0.6 },
      { hour: '2 PM', activity: 0.7 },
      { hour: '4 PM', activity: 0.8 },
      { hour: '6 PM', activity: 0.95 },
      { hour: '8 PM', activity: 1.0 },
      { hour: '10 PM', activity: 0.85 },
      { hour: '12 AM', activity: 0.2 },
    ],
    highlights: {
      mostActiveDay: 'Saturday',
      mostActiveHours: '4.2 hrs',
      preferredWindow: 'Evening, 6 PM - 10 PM',
    },
  };

  const attendance = {
    overallPercent: 87,
    subtitle: 'Overall attendance this semester',
    classesThisWeek: { attended: 12, total: 14 },
    classes: [],
  };

  const quickActions = [
    { label: 'Upload Notes', icon: 'Upload' },
    { label: 'Summarize PDF', icon: 'FileText' },
    { label: 'Generate Quiz', icon: 'HelpCircle' },
    { label: 'Flashcards', icon: 'Layers' },
    { label: 'Code Helper', icon: 'Code2' },
    { label: 'Study Planner', icon: 'CalendarDays' },
  ];

  const metrics = [studyStreak, hoursStudied, topicsCovered, quizzesTaken];

  return (
    <div className="flex h-screen w-full overflow-hidden bg-[#070913] text-white font-sans">
      <aside className="w-64 flex-shrink-0 flex flex-col bg-[#0c0f1d] border-r border-slate-900">
        <div className="flex items-center gap-3 px-5 py-5 border-b border-slate-900/60">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#6366f1] to-[#5b21b6] flex items-center justify-center flex-shrink-0">
            <Bot className="w-5 h-5 text-white" />
          </div>
          <div>
            <p className="text-white font-bold text-sm leading-tight">Poko AI</p>
            <p className="text-slate-500 text-[11px]">Your AI Study Companion</p>
          </div>
        </div>
        <Navigation items={navItems} onNavigate={onNavigate} />
        <UserProfile user={currentUser} />
      </aside>

      <div className="flex flex-1 min-w-0">
        <main className="flex-1 overflow-y-auto p-8 space-y-6">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold text-white">
                {`Good morning, ${currentUser.firstName}! 👋`}
              </h1>
              <p className="text-slate-400 text-sm mt-1">{greeting.subtitle}</p>
            </div>
            <div className="flex items-center gap-3 flex-shrink-0">
              <Input placeholder="Search anything..." icon={Search} className="w-56" />
              <button
                type="button"
                className="relative w-10 h-10 rounded-xl bg-[#0d1222] border border-slate-800/60 flex items-center justify-center hover:border-indigo-500/30 transition-colors"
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

          <HeroSearch hero={hero} />
          {!loading && <Sparklines metrics={metrics} />}

          <ClassAttendance attendance={attendance} />

          <div className="grid grid-cols-2 gap-4">
            <RecentChats chats={recentChats} />
            <ContinueLearning courses={continueLearning} />
          </div>

          <StudyOverview data={studyOverview} />
        </main>

        <aside className="w-96 flex-shrink-0 p-8 border-l border-slate-900/60 overflow-y-auto space-y-6">
          <TodaysPlan plan={todaysPlan} />
          <Deadlines deadlines={deadlines} />
          <StudyGoal goal={studyGoal} />
          <QuickActions actions={quickActions} />
        </aside>
      </div>
    </div>
  );
}
