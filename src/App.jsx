import { useState } from 'react';
import Dashboard from './pages/Dashboard';
import AIChat from './pages/AIChat';
import StudyHub from './pages/StudyHub';
import TaskManager from './pages/TaskManager';
import ExamsQuizzes from './pages/ExamsQuizzes';
import Settings from './pages/Settings';

const ROUTES = {
  Dashboard: Dashboard,
  'Chat with AI': AIChat,
  'Study Hub': StudyHub,
  'Tasks & Goals': TaskManager,
  'Exams & Quizzes': ExamsQuizzes,
  Settings: Settings,
};

export default function App() {
  const [activePage, setActivePage] = useState('Dashboard');

  const PageComponent = ROUTES[activePage] ?? Dashboard;

  return (
    <div className="h-screen overflow-hidden bg-[#070913] text-white">
      <PageComponent onNavigate={setActivePage} />
    </div>
  );
}
