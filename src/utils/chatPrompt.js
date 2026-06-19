const PENDING_CHAT_KEY = 'poko_pending_prompt';
const PENDING_UPLOAD_KEY = 'poko_open_upload';

export function queueChatPrompt(text) {
  if (text?.trim()) {
    sessionStorage.setItem(PENDING_CHAT_KEY, text.trim());
  }
}

export function consumeChatPrompt() {
  const text = sessionStorage.getItem(PENDING_CHAT_KEY);
  sessionStorage.removeItem(PENDING_CHAT_KEY);
  return text || null;
}

export function queueChatUpload() {
  sessionStorage.setItem(PENDING_UPLOAD_KEY, '1');
}

export function consumeChatUpload() {
  const flag = sessionStorage.getItem(PENDING_UPLOAD_KEY);
  sessionStorage.removeItem(PENDING_UPLOAD_KEY);
  return flag === '1';
}

export function navigateToChat(onNavigate, prompt) {
  queueChatPrompt(prompt);
  onNavigate?.('Chat with AI');
}

export function navigateToChatUpload(onNavigate) {
  queueChatUpload();
  onNavigate?.('Chat with AI');
}
