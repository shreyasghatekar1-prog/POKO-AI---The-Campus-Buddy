import { useState, useRef, useEffect } from 'react';
import ChatSidebar from '../components/chat/ChatSidebar';
import ChatHeader from '../components/chat/ChatHeader';
import MessageBubble from '../components/chat/MessageBubble';
import SuggestionPills from '../components/chat/SuggestionPills';
import ChatInput from '../components/chat/ChatInput';
import { getChats, getChat, createChat, addChatMessage } from '../services/api';

export default function AIChat({ onNavigate, navigationState }) {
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
  const [dbChats, setDbChats] = useState([]);
  const [activeConversationId, setActiveConversationId] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [inputValue, setInputValue] = useState('');
  
  const messagesEndRef = useRef(null);

  const currentUser = {
    name: 'Aryan Verma',
    firstName: 'Aryan',
    major: 'Computer Science',
    avatarUrl: '',
  };

  const notifications = { count: 3 };

  // Fetch chats on mount
  useEffect(() => {
    fetchChatsList();
  }, []);

  // Handle navigation state from other pages
  useEffect(() => {
    async function handleNavigationState() {
      if (!navigationState) return;

      if (navigationState.chatId) {
        await selectConversation(navigationState.chatId);
      } else if (navigationState.initialQuery) {
        await startNewChatWithQuery(navigationState.initialQuery);
      } else if (navigationState.mode === 'coding') {
        await startCodingMode();
      }
    }
    handleNavigationState();
  }, [navigationState]);

  // Auto-scroll to bottom of chat
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const fetchChatsList = async () => {
    try {
      const chats = await getChats();
      setDbChats(chats);
    } catch (err) {
      console.error('Failed to load chats:', err);
    }
  };

  const selectConversation = async (chatId) => {
    setIsLoading(true);
    setActiveConversationId(chatId);
    try {
      const chat = await getChat(chatId);
      const formatted = chat.messages.map((m) => ({
        id: m.id,
        sender: m.sender,
        text: m.text,
        timestamp: new Date(m.created_at).toLocaleTimeString('en-US', {
          hour: 'numeric',
          minute: '2-digit',
        }),
      }));
      if (formatted.length === 0) {
        setMessages([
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
      } else {
        setMessages(formatted);
      }
    } catch (err) {
      console.error('Failed to load conversation history:', err);
      // Fallback
      setMessages([
        {
          id: 1,
          sender: 'ai',
          text: `Failed to load conversation history: ${err.message}`,
          timestamp: new Date().toLocaleTimeString('en-US', {
            hour: 'numeric',
            minute: '2-digit',
          }),
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const startNewChatWithQuery = async (query) => {
    setIsLoading(true);
    try {
      const newChat = await createChat(query.substring(0, 40));
      setActiveConversationId(newChat.id);
      
      const userMsg = {
        id: Date.now(),
        sender: 'user',
        text: query,
        timestamp: new Date().toLocaleTimeString('en-US', {
          hour: 'numeric',
          minute: '2-digit',
        }),
      };
      setMessages([userMsg]);
      
      const response = await addChatMessage(newChat.id, 'user', query);
      const aiMsg = {
        id: response.id,
        sender: 'ai',
        text: response.text,
        timestamp: new Date(response.created_at).toLocaleTimeString('en-US', {
          hour: 'numeric',
          minute: '2-digit',
        }),
      };
      setMessages([userMsg, aiMsg]);
      await fetchChatsList();
    } catch (err) {
      console.error(err);
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now() + 1,
          sender: 'ai',
          text: `Failed to communicate with Gemini: ${err.message}`,
          timestamp: new Date().toLocaleTimeString('en-US', {
            hour: 'numeric',
            minute: '2-digit',
          }),
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const startCodingMode = async () => {
    setActiveConversationId(null);
    setMessages([
      {
        id: 'coding-greet',
        sender: 'ai',
        text: "Code Helper Mode: How can I help you write, debug, or optimize your code today? 💻",
        timestamp: new Date().toLocaleTimeString('en-US', {
          hour: 'numeric',
          minute: '2-digit',
        }),
      },
    ]);
  };

  const handleNewChat = () => {
    setActiveConversationId(null);
    setInputValue('');
    setMessages([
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
  };

  const categorizeConversations = (chats) => {
    const now = new Date();
    const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const yesterdayStart = new Date(todayStart.getTime() - 24 * 60 * 60 * 1000);

    const categorized = {
      today: [],
      yesterday: [],
      earlier: [],
    };

    chats.forEach((chat) => {
      const chatDate = new Date(chat.created_at);
      const timestamp = chatDate.toLocaleTimeString('en-US', {
        hour: 'numeric',
        minute: '2-digit',
      });

      const item = {
        id: chat.id,
        title: chat.title || 'Untitled Chat',
        timestamp:
          chatDate >= todayStart
            ? timestamp
            : chatDate >= yesterdayStart
              ? 'Yesterday'
              : chatDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      };

      if (chatDate >= todayStart) {
        categorized.today.push(item);
      } else if (chatDate >= yesterdayStart) {
        categorized.yesterday.push(item);
      } else {
        categorized.earlier.push(item);
      }
    });

    return categorized;
  };

  const recentConversations = categorizeConversations(dbChats);

  const suggestionPills = messages.length <= 1
    ? [
        "What's my plan today?",
        'What exams are coming up?',
        'How am I doing in DBMS?',
        'Explain recursion simply',
      ]
    : [];

  const handleSend = async (text) => {
    const userMsgText = text || inputValue;
    if (!userMsgText.trim() || isLoading) return;

    setIsLoading(true);

    const userMessage = {
      id: Date.now(),
      sender: 'user',
      text: userMsgText,
      timestamp: new Date().toLocaleTimeString('en-US', {
        hour: 'numeric',
        minute: '2-digit',
      }),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputValue('');

    try {
      let chatId = activeConversationId;
      if (!chatId) {
        const newChat = await createChat(userMsgText.substring(0, 40));
        chatId = newChat.id;
        setActiveConversationId(chatId);
        await fetchChatsList();
      }

      const aiMessageResponse = await addChatMessage(chatId, 'user', userMsgText);

      const aiMessage = {
        id: aiMessageResponse.id,
        sender: 'ai',
        text: aiMessageResponse.text,
        timestamp: new Date(aiMessageResponse.created_at).toLocaleTimeString('en-US', {
          hour: 'numeric',
          minute: '2-digit',
        }),
      };

      setMessages((prev) => [...prev, aiMessage]);
      await fetchChatsList();
    } catch (err) {
      console.error(err);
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
        activeConversationId={activeConversationId}
        notificationCount={notifications.count}
        onNavigate={onNavigate}
        onSelectConversation={selectConversation}
        onNewChat={handleNewChat}
      />

      <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <div className="flex flex-col flex-1 min-h-0 p-8">
          <ChatHeader title={activeConversationId ? 'Chat with Poko AI' : 'New Conversation'} />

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
                <div className="w-2.5 h-2.5 rounded-full bg-indigo-500 animate-bounce" style={{ animationDelay: '0ms' }} />
                <div className="w-2.5 h-2.5 rounded-full bg-indigo-500 animate-bounce" style={{ animationDelay: '150ms' }} />
                <div className="w-2.5 h-2.5 rounded-full bg-indigo-500 animate-bounce" style={{ animationDelay: '300ms' }} />
              </div>
            )}
            <div ref={messagesEndRef} />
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
