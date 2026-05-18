import { useState } from 'react';
import Dashboard from './pages/Dashboard';
import AIChat from './pages/AIChat';
import StudyHub from './pages/StudyHub';

const ROUTES = {
  Dashboard: Dashboard,
  'Chat with AI': AIChat,
  'Study Hub': StudyHub,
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
