<<<<<<< Updated upstream
import { useState, useRef, useEffect } from 'react';
=======
import { useCallback, useEffect, useRef, useState } from 'react';
>>>>>>> Stashed changes
import ChatSidebar from '../components/chat/ChatSidebar';
import ChatHeader from '../components/chat/ChatHeader';
import MessageBubble from '../components/chat/MessageBubble';
import SuggestionPills from '../components/chat/SuggestionPills';
import ChatInput from '../components/chat/ChatInput';
<<<<<<< Updated upstream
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
=======
import ChatFileUpload from '../components/chat/ChatFileUpload';
import MobileTopBar from '../components/layout/MobileTopBar';
import SidebarDrawer from '../components/layout/SidebarDrawer';
import {
  createConversation,
  deleteConversation,
  fetchChatBootstrap,
  fetchConversation,
  fetchConversations,
  refreshSuggestions,
  sendChatMessage,
  toggleConversationBookmark,
  updateConversationTitle,
  uploadChatFile,
} from '../api/chat';
import { consumeChatPrompt, consumeChatUpload } from '../utils/chatPrompt';

function ChatStatus({ title, detail, onRetry }) {
  return (
    <div className="flex-1 flex items-center justify-center p-8">
      <div className="max-w-md text-center space-y-3">
        <p className="text-lg font-semibold text-white">{title}</p>
        <p className="text-sm text-slate-400">{detail}</p>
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

export default function AIChat({ onNavigate }) {
  const [currentUser, setCurrentUser] = useState(null);
  const [notifications, setNotifications] = useState({ count: 0 });
  const [recentConversations, setRecentConversations] = useState(null);
  const [currentConversation, setCurrentConversation] = useState(null);
  const [suggestionPills, setSuggestionPills] = useState([]);
  const [inputPlaceholder, setInputPlaceholder] = useState('Ask Poko AI anything...');
  const [draft, setDraft] = useState('');
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);
  const [refreshingSuggestions, setRefreshingSuggestions] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [uploadFileName, setUploadFileName] = useState(null);
  const [openUploadTrigger, setOpenUploadTrigger] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [error, setError] = useState(null);
  const messagesEndRef = useRef(null);
  const fileInputRef = useRef(null);
  const pendingHandled = useRef(false);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const loadBootstrap = useCallback(() => {
    setLoading(true);
    setError(null);
    fetchChatBootstrap()
      .then((payload) => {
        setCurrentUser(payload.currentUser);
        setNotifications(payload.notifications);
        setRecentConversations(payload.recentConversations);
        setCurrentConversation(payload.currentConversation);
        setSuggestionPills(payload.suggestionPills ?? []);
        setInputPlaceholder(payload.inputPlaceholder ?? 'Ask Poko AI anything...');
      })
      .catch((err) => setError(err.message ?? 'Failed to load chat'))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    loadBootstrap();
  }, [loadBootstrap]);

  useEffect(() => {
    if (!sending) scrollToBottom();
  }, [currentConversation?.messages, sending]);

  const handleSend = useCallback(
    async (text) => {
      if (!currentConversation?.id || sending) return;

      setSending(true);
      setError(null);
      setDraft('');

      try {
        const result = await sendChatMessage(currentConversation.id, text);
        setCurrentConversation(result.conversation);
        setRecentConversations(result.recentConversations);
        if (result.suggestionPills) setSuggestionPills(result.suggestionPills);
      } catch (err) {
        setError(err.message ?? 'Failed to send message');
        setDraft(text);
      } finally {
        setSending(false);
      }
    },
    [currentConversation?.id, sending]
  );

  useEffect(() => {
    if (loading || pendingHandled.current || !currentConversation?.id) return;
    const prompt = consumeChatPrompt();
    if (prompt) {
      pendingHandled.current = true;
      handleSend(prompt);
    }
  }, [loading, currentConversation?.id, handleSend]);

  useEffect(() => {
    if (!loading && currentConversation?.id && consumeChatUpload()) {
      setOpenUploadTrigger(true);
      const t = setTimeout(() => setOpenUploadTrigger(false), 200);
      return () => clearTimeout(t);
    }
  }, [loading, currentConversation?.id]);

  const handleUpload = async (file) => {
    if (!currentConversation?.id || uploading || sending) return;

    setUploading(true);
    setUploadFileName(file.name);
    setError(null);
    setSidebarOpen(false);

    try {
      const result = await uploadChatFile(currentConversation.id, file);
      setCurrentConversation(result.conversation);
      setRecentConversations(result.recentConversations);
      if (result.suggestionPills) setSuggestionPills(result.suggestionPills);
    } catch (err) {
      setError(err.message ?? 'Failed to upload file');
    } finally {
      setUploading(false);
      setUploadFileName(null);
    }
  };

  const handleSelectConversation = async (conversationId) => {
    if (conversationId === currentConversation?.id || sending) return;
    try {
      const { conversation } = await fetchConversation(conversationId);
      setCurrentConversation(conversation);
      setDraft('');
      setError(null);
      setSidebarOpen(false);
    } catch (err) {
      setError(err.message ?? 'Failed to load conversation');
    }
  };

  const handleSearch = async (query) => {
    try {
      const { recentConversations: recent } = await fetchConversations(query);
      setRecentConversations(recent);
    } catch (err) {
      setError(err.message);
    }
  };

  const handleNewChat = async () => {
    try {
      const { conversation, recentConversations: recent } = await createConversation();
      setCurrentConversation(conversation);
      setRecentConversations(recent);
      setDraft('');
      setError(null);
      pendingHandled.current = false;
      setSidebarOpen(false);
    } catch (err) {
      setError(err.message ?? 'Failed to create conversation');
    }
  };

  const handleRename = async () => {
    if (!currentConversation?.id) return;
    const title = window.prompt('Conversation title', currentConversation.title);
    if (!title?.trim()) return;
    try {
      const { conversation, recentConversations: recent } = await updateConversationTitle(
        currentConversation.id,
        title.trim()
      );
      setCurrentConversation(conversation);
      setRecentConversations(recent);
    } catch (err) {
      setError(err.message);
    }
  };

  const handleBookmark = async () => {
    if (!currentConversation?.id) return;
    try {
      const { bookmarked, recentConversations: recent } = await toggleConversationBookmark(
        currentConversation.id
      );
      setCurrentConversation((prev) => ({ ...prev, bookmarked }));
      setRecentConversations(recent);
    } catch (err) {
      setError(err.message);
    }
  };

  const handleDelete = async () => {
    if (!currentConversation?.id) return;
    if (!window.confirm('Delete this conversation?')) return;
    try {
      const { conversation, recentConversations: recent } = await deleteConversation(
        currentConversation.id
      );
      setCurrentConversation(conversation);
      setRecentConversations(recent);
      setDraft('');
    } catch (err) {
      setError(err.message);
    }
  };

  const handleRefreshSuggestions = async () => {
    if (!currentConversation?.id) return;
    setRefreshingSuggestions(true);
    try {
      const { suggestionPills: pills } = await refreshSuggestions(currentConversation.id);
      setSuggestionPills(pills);
    } catch (err) {
      setError(err.message);
    } finally {
      setRefreshingSuggestions(false);
    }
  };

  if (loading) {
    return (
      <div className="flex h-[100dvh] w-full overflow-hidden bg-[#070913] text-white font-sans">
        <ChatStatus title="Loading chat..." detail="Connecting to Poko AI backend." />
      </div>
    );
  }

  if (error && !currentConversation) {
    return (
      <div className="flex h-[100dvh] w-full overflow-hidden bg-[#070913] text-white font-sans">
        <ChatStatus
          title="Could not load chat"
          detail={`${error}. Start FastAPI on port 8000.`}
          onRetry={loadBootstrap}
        />
      </div>
    );
  }

  return (
    <div className="flex h-[100dvh] w-full overflow-hidden bg-[#070913] text-white font-sans">
      <MobileTopBar
        title={currentConversation?.title ?? 'Chat with AI'}
        onMenuClick={() => setSidebarOpen(true)}
      />

      <SidebarDrawer
        open={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        className="bg-[#0c1022] border-r border-slate-900/60"
      >
        <ChatSidebar
          currentUser={currentUser}
          recentConversations={recentConversations}
          activeConversationId={currentConversation?.id}
          notificationCount={notifications.count}
          onNavigate={onNavigate}
          onSelectConversation={handleSelectConversation}
          onNewChat={handleNewChat}
          onSearch={handleSearch}
          onNavClick={() => setSidebarOpen(false)}
        />
      </SidebarDrawer>

      <main className="flex-1 flex flex-col min-w-0 overflow-hidden pt-14 lg:pt-0">
        <div className="flex flex-col flex-1 min-h-0 page-padding">
          <ChatHeader
            title={currentConversation?.title ?? 'Chat with AI'}
            bookmarked={currentConversation?.bookmarked}
            onRename={handleRename}
            onBookmark={handleBookmark}
            onDelete={handleDelete}
          />

          {error && <p className="text-sm text-red-400 mb-2 flex-shrink-0">{error}</p>}

          <div className="flex-1 overflow-y-auto min-h-0 pr-1 -mr-1">
            {currentConversation?.messages?.map((message) => (
>>>>>>> Stashed changes
              <MessageBubble
                key={message.id}
                message={message}
                firstName={currentUser?.firstName ?? 'there'}
              />
            ))}
<<<<<<< Updated upstream
            {isLoading && (
              <div className="flex items-center gap-2 text-slate-400 text-sm mt-2 ml-12">
                <div className="w-2.5 h-2.5 rounded-full bg-indigo-500 animate-bounce" style={{ animationDelay: '0ms' }} />
                <div className="w-2.5 h-2.5 rounded-full bg-indigo-500 animate-bounce" style={{ animationDelay: '150ms' }} />
                <div className="w-2.5 h-2.5 rounded-full bg-indigo-500 animate-bounce" style={{ animationDelay: '300ms' }} />
              </div>
=======
            {(sending || uploading) && (
              <p className="text-sm text-slate-500 ml-11 mb-4">
                {uploading ? 'Uploading and analyzing your file…' : 'Poko AI is thinking…'}
              </p>
>>>>>>> Stashed changes
            )}
            <div ref={messagesEndRef} />
          </div>

<<<<<<< Updated upstream
          <SuggestionPills suggestions={suggestionPills} onPillClick={handlePillClick} />
          <ChatInput
            placeholder="Ask Poko AI anything..."
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onSend={() => handleSend()}
            disabled={isLoading}
=======
          <ChatFileUpload
            onUpload={handleUpload}
            uploading={uploading}
            uploadLabel={uploadFileName}
            openUploadTrigger={openUploadTrigger}
            disabled={sending}
            fileInputRef={fileInputRef}
          />

          <SuggestionPills
            suggestions={suggestionPills}
            onSelect={handleSend}
            onRefresh={handleRefreshSuggestions}
            disabled={sending || uploading}
            refreshing={refreshingSuggestions}
          />
          <ChatInput
            placeholder={inputPlaceholder}
            value={draft}
            onChange={setDraft}
            onSend={handleSend}
            onAttachClick={() => fileInputRef.current?.click()}
            uploading={uploading}
            disabled={sending}
>>>>>>> Stashed changes
          />
        </div>
      </main>
    </div>
  );
}
