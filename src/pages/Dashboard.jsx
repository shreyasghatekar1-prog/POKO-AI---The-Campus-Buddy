import { Bell, Bot, Search } from 'lucide-react';
import Navigation from '../components/sidebar/Navigation';
import UpgradePro from '../components/sidebar/UpgradePro';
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

const dashboardState = {
  currentUser: {
    name: 'Aryan Verma',
    firstName: 'Aryan',
    major: 'Computer Science',
    avatarUrl: '',
  },
  greeting: {
    subtitle: 'Ready to learn something amazing today?',
  },
  notifications: { count: 3 },
  studyStreak: {
    label: 'Study Streak',
    value: '7 Days',
    subtitle: 'Keep it up! 🔥',
    history: [1, 2, 4, 3, 5, 4, 7],
    chartType: 'area',
  },
  hoursStudied: {
    label: 'Hours Studied',
    value: '12.4 hrs',
    subtitle: 'This Week',
    history: [1, 2, 1.5, 3, 2, 4.2, 1],
    chartType: 'bar',
  },
  topicsCovered: {
    label: 'Topics Covered',
    value: 18,
    subtitle: 'This Week',
    history: [10, 12, 14, 15, 16, 17, 18],
    chartType: 'area',
  },
  quizzesTaken: {
    label: 'Quizzes Taken',
    value: 5,
    subtitle: 'This Week',
    history: [1, 2, 2, 3, 4, 4, 5],
    chartType: 'area',
  },
  hero: {
    title: 'How can I help you today?',
    subtitle: 'Ask me anything about your studies, assignments, or exams.',
    placeholder: 'Ask Poko AI anything...',
    pills: [
      'Explain Quantum Computing',
      'Study Plan for DSA',
      'Summarize this PDF',
      'Help with Code',
    ],
  },
  recentChats: [
    { title: 'Explain dynamic programming...', relativeTime: '2 hours ago' },
    { title: 'Difference between AI, ML...', relativeTime: '5 hours ago' },
    { title: 'DBMS normalization types', relativeTime: 'Yesterday' },
    { title: 'OS scheduling algorithms', relativeTime: '2 days ago' },
  ],
  continueLearning: [
    { name: 'DSA', topic: 'Arrays & Linked Lists', percent: 65 },
    { name: 'DBMS', topic: 'Normalization', percent: 40 },
    { name: 'OS', topic: 'Process Scheduling', percent: 30 },
    { name: 'Discrete Math', topic: 'Graph Theory', percent: 70 },
  ],
  studyOverview: {
    distribution: [
      { name: 'DSA', value: 35 },
      { name: 'DBMS', value: 25 },
      { name: 'OS', value: 20 },
      { name: 'Others', value: 20 },
    ],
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
  },
  todaysPlan: {
    completionPercent: 65,
    tasks: [
      { title: 'DSA - Arrays Practice', time: '9:00 AM', completed: true },
      { title: 'DBMS - Assignment Draft', time: '11:00 AM', completed: true },
      { title: 'OS - Read Chapter 4', time: '2:00 PM', completed: false },
      { title: 'Discrete Math - Problem Set', time: '5:00 PM', completed: false },
    ],
  },
  deadlines: [
    {
      title: 'DBMS Assignment',
      date: 'May 20, 2026',
      daysLeftLabel: '2 Days Left',
      urgency: 'red',
    },
    {
      title: 'DSA Project',
      date: 'May 23, 2026',
      daysLeftLabel: '5 Days Left',
      urgency: 'amber',
    },
    {
      title: 'OS Quiz',
      date: 'May 25, 2026',
      daysLeftLabel: '7 Days Left',
      urgency: 'green',
    },
  ],
  studyGoal: {
    current: 128,
    target: 200,
    message: "You're doing great! Keep pushing forward. 💪",
  },
  attendance: {
    overallPercent: 87,
    subtitle: 'Overall attendance this semester',
    classesThisWeek: { attended: 12, total: 14 },
    classes: [
      {
        id: 'dsa',
        name: 'Data Structures & Algorithms',
        code: 'CS301',
        schedule: 'Mon, Wed · 10:00 AM',
        percent: 92,
        sessionsAttended: 23,
        sessionsTotal: 25,
        status: 'present',
      },
      {
        id: 'dbms',
        name: 'Database Management Systems',
        code: 'CS302',
        schedule: 'Tue, Thu · 11:00 AM',
        percent: 88,
        sessionsAttended: 22,
        sessionsTotal: 25,
        status: 'present',
      },
      {
        id: 'os',
        name: 'Operating Systems',
        code: 'CS303',
        schedule: 'Mon, Fri · 2:00 PM',
        percent: 76,
        sessionsAttended: 19,
        sessionsTotal: 25,
        status: 'upcoming',
      },
      {
        id: 'discrete',
        name: 'Discrete Mathematics',
        code: 'MA201',
        schedule: 'Wed · 9:00 AM',
        percent: 84,
        sessionsAttended: 21,
        sessionsTotal: 25,
        status: 'absent',
      },
    ],
  },
  quickActions: [
    { label: 'Upload Notes', icon: 'Upload' },
    { label: 'Summarize PDF', icon: 'FileText' },
    { label: 'Generate Quiz', icon: 'HelpCircle' },
    { label: 'Flashcards', icon: 'Layers' },
    { label: 'Code Helper', icon: 'Code2' },
    { label: 'Study Planner', icon: 'CalendarDays' },
  ],
};

export default function Dashboard({ onNavigate }) {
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
  } = dashboardState;

  const navItems = getNavItems('Dashboard');
  const metrics = [studyStreak, hoursStudied, topicsCovered, quizzesTaken];

  return (
    <div className="flex h-screen w-full overflow-hidden bg-[#070913] text-white font-sans">
      {/* Left Sidebar */}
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
        <UpgradePro />
        <UserProfile user={currentUser} />
      </aside>

      {/* Main content area */}
      <div className="flex flex-1 min-w-0">
        {/* Center column */}
        <main className="flex-1 overflow-y-auto p-8 space-y-6">
          {/* Header */}
          <div className="flex items-start justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold text-white">
                {`Good morning, ${currentUser.firstName}! 👋`}
              </h1>
              <p className="text-slate-400 text-sm mt-1">{greeting.subtitle}</p>
            </div>
            <div className="flex items-center gap-3 flex-shrink-0">
              <Input
                placeholder="Search anything..."
                icon={Search}
                className="w-56"
              />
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
          <Sparklines metrics={metrics} />

          <ClassAttendance attendance={attendance} />

          <div className="grid grid-cols-2 gap-4">
            <RecentChats chats={recentChats} />
            <ContinueLearning courses={continueLearning} />
          </div>

          <StudyOverview data={studyOverview} />
        </main>

        {/* Right utility column */}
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
