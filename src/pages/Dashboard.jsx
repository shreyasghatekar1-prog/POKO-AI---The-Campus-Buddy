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
import { getDashboard, getUser, getCourses, getChats, updateTask, sendMessage } from '../services/api';

function SkeletonCard({ lines = 3, className = '' }) {
  return (
    <div className={`animate-pulse space-y-3 p-6 bg-[#0c0f1d] border border-slate-900/60 rounded-3xl ${className}`}>
      <div className="h-4 bg-slate-800/80 rounded w-1/3"></div>
      <div className="space-y-2 mt-4">
        {Array.from({ length: lines }).map((_, i) => (
          <div key={i} className="h-3 bg-slate-800/60 rounded w-full"></div>
        ))}
      </div>
    </div>
  );
}

function formatRelativeTime(dateString) {
  if (!dateString) return 'Sometime ago';
  const date = new Date(dateString);
  const now = new Date();
  const diffMs = now - date;
  const diffSec = Math.floor(diffMs / 1000);
  const diffMin = Math.floor(diffSec / 60);
  const diffHr = Math.floor(diffMin / 60);
  const diffDay = Math.floor(diffHr / 24);

  if (diffSec < 60) return 'Just now';
  if (diffMin < 60) return `${diffMin} min${diffMin > 1 ? 's' : ''} ago`;
  if (diffHr < 24) return `${diffHr} hour${diffHr > 1 ? 's' : ''} ago`;
  if (diffDay === 1) return 'Yesterday';
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

export default function Dashboard({ onNavigate }) {
  const [user, setUser] = useState(null);
  const [dashboardData, setDashboardData] = useState(null);
  const [courses, setCourses] = useState([]);
  const [chats, setChats] = useState([]);
  const [loading, setLoading] = useState(true);

  // PDF Modal State
  const [isPdfModalOpen, setIsPdfModalOpen] = useState(false);
  const [selectedPdfName, setSelectedPdfName] = useState('');
  const [selectedPdfSize, setSelectedPdfSize] = useState('');
  const [pdfSummaryResult, setPdfSummaryResult] = useState('');
  const [pdfLoading, setPdfLoading] = useState(false);

  async function fetchData() {
    try {
      const [dash, userData, courseData, chatsData] = await Promise.all([
        getDashboard(),
        getUser(1),
        getCourses(),
        getChats(),
      ]);
      setDashboardData(dash);
      setUser(userData);
      setCourses(courseData);
      setChats(chatsData);
    } catch (err) {
      console.error('Failed to load dashboard:', err);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchData();
  }, []);

  const handleToggleTask = async (taskId, currentCompleted) => {
    const newStatus = currentCompleted ? 'pending' : 'completed';
    try {
      await updateTask(taskId, { status: newStatus });
      await fetchData();
    } catch (err) {
      console.error('Failed to toggle task:', err);
    }
  };

  const handleAskPoko = (query) => {
    onNavigate('Chat with AI', { initialQuery: query });
  };

  const handleQuickAction = (label) => {
    if (label === 'Upload Notes') {
      onNavigate('Notes');
    } else if (label === 'Summarize PDF') {
      setIsPdfModalOpen(true);
    } else if (label === 'Generate Quiz') {
      onNavigate('Quiz Generator');
    } else if (label === 'Flashcards') {
      onNavigate('Flashcard Generator');
    } else if (label === 'Code Helper') {
      onNavigate('Chat with AI', { mode: 'coding' });
    } else if (label === 'Study Planner') {
      onNavigate('Tasks & Goals');
    }
  };

  const handlePdfFileSelect = (e) => {
    const file = e.target.files[0];
    if (file && file.type === 'application/pdf') {
      setSelectedPdfName(file.name);
      setSelectedPdfSize((file.size / (1024 * 1024)).toFixed(2) + ' MB');
      setPdfSummaryResult('');
    } else {
      alert('Please select a valid PDF file.');
    }
  };

  const handleSummarizePdf = async () => {
    if (!selectedPdfName) return;
    setPdfLoading(true);
    setPdfSummaryResult('');
    try {
      const prompt = `Act as an academic helper. Please generate a detailed, beautifully structured summary with bullet points for a college study document titled: "${selectedPdfName}". Make it sound professional and very helpful for studying.`;
      const data = await sendMessage(prompt);
      setPdfSummaryResult(data.response);
    } catch (err) {
      console.error(err);
      setPdfSummaryResult(`Failed to generate summary: ${err.message}. Please verify that the backend server is running.`);
    } finally {
      setPdfLoading(false);
    }
  };

  const closePdfModal = () => {
    setIsPdfModalOpen(false);
    setSelectedPdfName('');
    setSelectedPdfSize('');
    setPdfSummaryResult('');
    setPdfLoading(false);
  };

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
  const upcomingExams = [...(dashboardData?.upcoming_exams || [])].sort(
    (a, b) => new Date(a.date) - new Date(b.date)
  );
  const goals = dashboardData?.goals || [];
  const dbCourses = dashboardData?.active_courses || courses;

  const completedToday = todayTasks.filter((t) => t.status === 'completed').length;
  const totalToday = todayTasks.length;
  const pendingToday = todayTasks.filter((t) => t.status !== 'completed').length;
  const completionPercent = totalToday > 0 ? Math.round((completedToday / totalToday) * 100) : 0;

  const todaysPlan = {
    completionPercent,
    tasks: todayTasks.map((t) => ({
      id: t.id,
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
    value: `${completedToday} Tasks`,
    subtitle: 'Completed Today',
    history: [1, 2, 4, 3, 5, 4, completedToday],
    chartType: 'area',
  };

  const hoursStudied = {
    label: "Today's Tasks",
    value: `${pendingToday}`,
    subtitle: 'Pending Today',
    history: [pendingToday],
    chartType: 'bar',
  };

  const topicsCovered = {
    label: 'Courses Enrolled',
    value: dbCourses.length,
    subtitle: 'Active Courses',
    history: [dbCourses.length],
    chartType: 'area',
  };

  const quizzesTaken = {
    label: 'Upcoming Exams',
    value: upcomingExams.length,
    subtitle: 'Scheduled Exams',
    history: [upcomingExams.length],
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

  const recentChats = chats.slice(0, 4).map((c) => ({
    id: c.id,
    title: c.title || 'Untitled Chat',
    relativeTime: formatRelativeTime(c.created_at),
  }));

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

          <HeroSearch hero={hero} onSearch={handleAskPoko} />
          
          {loading ? (
            <div className="grid grid-cols-4 gap-4 animate-pulse">
              <SkeletonCard lines={1} className="!p-5" />
              <SkeletonCard lines={1} className="!p-5" />
              <SkeletonCard lines={1} className="!p-5" />
              <SkeletonCard lines={1} className="!p-5" />
            </div>
          ) : (
            <Sparklines metrics={metrics} />
          )}

          {loading ? (
            <SkeletonCard lines={3} />
          ) : (
            <ClassAttendance attendance={attendance} />
          )}

          <div className="grid grid-cols-2 gap-4">
            {loading ? (
              <SkeletonCard lines={4} />
            ) : (
              <RecentChats chats={recentChats} onChatClick={(chatId) => onNavigate('Chat with AI', { chatId })} />
            )}

            {loading ? (
              <SkeletonCard lines={4} />
            ) : (
              <ContinueLearning courses={continueLearning} />
            )}
          </div>

          {loading ? (
            <SkeletonCard lines={5} />
          ) : (
            <StudyOverview data={studyOverview} />
          )}
        </main>

        <aside className="w-96 flex-shrink-0 p-8 border-l border-slate-900/60 overflow-y-auto space-y-6">
          {loading ? (
            <div className="space-y-6">
              <SkeletonCard lines={4} />
              <SkeletonCard lines={3} />
              <SkeletonCard lines={2} />
            </div>
          ) : (
            <>
              <TodaysPlan plan={todaysPlan} onToggleTask={handleToggleTask} />
              <Deadlines deadlines={deadlines} />
              <StudyGoal goal={studyGoal} />
            </>
          )}
          <QuickActions actions={quickActions} onAction={handleQuickAction} />
        </aside>
      </div>

      {/* PDF Upload Modal */}
      {isPdfModalOpen && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-[#0c0f1d] border border-slate-800/60 rounded-3xl p-6 w-full max-w-lg relative space-y-4 shadow-2xl">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-white">Summarize PDF with Poko AI</h3>
              <button
                onClick={closePdfModal}
                className="text-slate-400 hover:text-white transition-colors p-1.5 rounded-lg hover:bg-white/5"
              >
                ✕
              </button>
            </div>

            <div className="space-y-4">
              <label className="border-2 border-dashed border-slate-800 hover:border-indigo-500/50 rounded-2xl p-8 flex flex-col items-center justify-center cursor-pointer transition-colors text-center group">
                <input
                  type="file"
                  accept="application/pdf"
                  onChange={handlePdfFileSelect}
                  className="hidden"
                />
                <div className="w-12 h-12 rounded-xl bg-indigo-500/10 flex items-center justify-center mb-3 group-hover:scale-105 transition-transform">
                  <span className="text-indigo-400">📄</span>
                </div>
                {selectedPdfName ? (
                  <div>
                    <p className="text-sm font-semibold text-white truncate max-w-[280px]">
                      {selectedPdfName}
                    </p>
                    <p className="text-xs text-slate-500 mt-1">{selectedPdfSize}</p>
                  </div>
                ) : (
                  <div>
                    <p className="text-sm font-medium text-slate-300">
                      Click to choose or drag a PDF here
                    </p>
                    <p className="text-xs text-slate-500 mt-1">PDF documents up to 10MB</p>
                  </div>
                )}
              </label>

              {selectedPdfName && (
                <button
                  type="button"
                  onClick={handleSummarizePdf}
                  disabled={pdfLoading}
                  className="w-full py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold transition-colors flex items-center justify-center gap-2 disabled:bg-slate-800 disabled:text-slate-500"
                >
                  {pdfLoading ? (
                    <>
                      <div className="w-4 h-4 border-2 border-slate-500 border-t-white rounded-full animate-spin" />
                      Analyzing Document...
                    </>
                  ) : (
                    'Summarize with Poko AI'
                  )}
                </button>
              )}

              {pdfSummaryResult && (
                <div className="mt-4 p-4 rounded-xl bg-[#070913] border border-slate-800/80 max-h-48 overflow-y-auto">
                  <p className="text-xs font-bold text-indigo-400 uppercase mb-2">AI Summary</p>
                  <p className="text-xs text-slate-300 leading-relaxed whitespace-pre-line">
                    {pdfSummaryResult}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
