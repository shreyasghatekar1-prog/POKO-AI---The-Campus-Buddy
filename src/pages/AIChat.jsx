
import { useCallback, useEffect, useRef, useState } from 'react';

import ChatSidebar from '../components/chat/ChatSidebar';
import ChatHeader from '../components/chat/ChatHeader';
import MessageBubble from '../components/chat/MessageBubble';
import SuggestionPills from '../components/chat/SuggestionPills';
import ChatInput from '../components/chat/ChatInput';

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

              <MessageBubble
                key={message.id}
                message={message}
                firstName={currentUser?.firstName ?? 'there'}
              />
            ))}

            {(sending || uploading) && (
              <p className="text-sm text-slate-500 ml-11 mb-4">
                {uploading ? 'Uploading and analyzing your file…' : 'Poko AI is thinking…'}
              </p>

            )}
            <div ref={messagesEndRef} />
          </div>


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

          />
        </div>
      </main>
    </div>
  );
}
