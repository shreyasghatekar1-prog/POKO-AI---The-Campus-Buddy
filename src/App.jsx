import { useState } from 'react';
import Dashboard from './pages/Dashboard';
import AIChat from './pages/AIChat';
import StudyHub from './pages/StudyHub';
import TaskManager from './pages/TaskManager';
import ExamsQuizzes from './pages/ExamsQuizzes';
import Settings from './pages/Settings';
import Notes from './pages/Notes';
import QuizGenerator from './pages/QuizGenerator';
import FlashcardGenerator from './pages/FlashcardGenerator';
import VoiceAssistant from './components/VoiceAssistant';

const ROUTES = {
  Dashboard: Dashboard,
  'Chat with AI': AIChat,
  'Study Hub': StudyHub,
  'Tasks & Goals': TaskManager,
  'Exams & Quizzes': ExamsQuizzes,
  Settings: Settings,
  Notes: Notes,
  'Quiz Generator': QuizGenerator,
  'Flashcard Generator': FlashcardGenerator,
};

export default function App() {
  const [activePage, setActivePage] = useState('Dashboard');
  const [navigationState, setNavigationState] = useState(null);

  const handleNavigate = (page, state = null) => {
    setActivePage(page);
    setNavigationState(state);
  };

  const PageComponent = ROUTES[activePage] ?? Dashboard;

  return (
<<<<<<< Updated upstream
    <div className="h-screen overflow-hidden bg-[#070913] text-white">
      <PageComponent onNavigate={handleNavigate} navigationState={navigationState} />
      <VoiceAssistant />
=======
    <div className="h-[100dvh] overflow-hidden bg-[#070913] text-white">
      <PageComponent onNavigate={setActivePage} />
>>>>>>> Stashed changes
    </div>
  );
}
