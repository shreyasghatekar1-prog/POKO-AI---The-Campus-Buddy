import { useState, useRef, useEffect } from 'react';
import ChatSidebar from '../components/chat/ChatSidebar';
import ChatHeader from '../components/chat/ChatHeader';
import MessageBubble from '../components/chat/MessageBubble';
import SuggestionPills from '../components/chat/SuggestionPills';
import ChatInput from '../components/chat/ChatInput';
import { sendMessage } from '../services/api';

export default function AIChat({ onNavigate }) {
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: 'ai',
      text: "Hello! I'm Poko AI, your intelligent academic assistant. Ask me anything about your courses, tasks, exams, or studies! 🎓",
      timestamp: new Date().toLocaleTimeString('en-US', {
        hour: 'numeric',
        minute: '2-digit',
      }),
    },
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const [inputValue, setInputValue] = useState('');

  const currentUser = {
    name: 'User',
    firstName: 'User',
    major: 'Major Here',
    avatarUrl: '',
  };

  const notifications = { count: 3 };

  const recentConversations = {
    today: [
      {
        id: 'current',
        title: messages.length > 1 ? messages[messages.length - 1].text.substring(0, 30) + '...' : 'New Chat',
        timestamp: new Date().toLocaleTimeString('en-US', {
          hour: 'numeric',
          minute: '2-digit',
        }),
      },
    ],
    yesterday: [],
    earlier: [],
  };

  const suggestionPills = messages.length <= 1
    ? [
        "What's my plan today?",
        'What exams are coming up?',
        'How am I doing in DBMS?',
        'Explain recursion simply',
      ]
    : [];

  const handleSend = async (text) => {
    const userMsg = text || inputValue;
    if (!userMsg.trim() || isLoading) return;

    const timestamp = new Date().toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
    });

    const userMessage = {
      id: Date.now(),
      sender: 'user',
      text: userMsg,
      timestamp,
      status: 'sent',
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputValue('');
    setIsLoading(true);

    try {
      const data = await sendMessage(userMsg);

      const aiMessage = {
        id: Date.now() + 1,
        sender: 'ai',
        text: data.response,
        timestamp: new Date().toLocaleTimeString('en-US', {
          hour: 'numeric',
          minute: '2-digit',
        }),
      };

      setMessages((prev) => [...prev, aiMessage]);
    } catch (err) {
      const errorMessage = {
        id: Date.now() + 1,
        sender: 'ai',
        text: `I'm having trouble connecting to my backend. Please make sure the FastAPI server is running. Error: ${err.message}`,
        timestamp: new Date().toLocaleTimeString('en-US', {
          hour: 'numeric',
          minute: '2-digit',
        }),
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handlePillClick = (pill) => {
    handleSend(pill);
  };

  return (
    <div className="flex h-screen w-full overflow-hidden bg-[#070913] text-white font-sans">
      <ChatSidebar
        currentUser={currentUser}
        recentConversations={recentConversations}
        activeConversationId="current"
        notificationCount={notifications.count}
        onNavigate={onNavigate}
      />

      <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <div className="flex flex-col flex-1 min-h-0 p-8">
          <ChatHeader title={messages.length > 1 ? 'Chat with Poko AI' : 'New Conversation'} />

          <div className="flex-1 overflow-y-auto min-h-0 pr-2 -mr-2">
            {messages.map((message) => (
              <MessageBubble
                key={message.id}
                message={message}
                firstName={currentUser.firstName}
              />
            ))}
            {isLoading && (
              <div className="flex items-center gap-2 text-slate-400 text-sm mt-2 ml-12">
                <div className="w-2 h-2 rounded-full bg-indigo-500 animate-bounce" style={{ animationDelay: '0ms' }} />
                <div className="w-2 h-2 rounded-full bg-indigo-500 animate-bounce" style={{ animationDelay: '150ms' }} />
                <div className="w-2 h-2 rounded-full bg-indigo-500 animate-bounce" style={{ animationDelay: '300ms' }} />
              </div>
            )}
          </div>

          <SuggestionPills suggestions={suggestionPills} onPillClick={handlePillClick} />
          <ChatInput
            placeholder="Ask Poko AI anything..."
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onSend={() => handleSend()}
            disabled={isLoading}
          />
        </div>
      </main>
    </div>
  );
}
