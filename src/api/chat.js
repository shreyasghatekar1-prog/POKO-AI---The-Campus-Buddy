import { apiFetch } from './client';

export function fetchChatBootstrap() {
  return apiFetch('/api/chat/bootstrap');
}

export function fetchConversations(query = '') {
  const q = query.trim() ? `?q=${encodeURIComponent(query.trim())}` : '';
  return apiFetch(`/api/chat/conversations${q}`);
}

export function fetchConversation(conversationId) {
  return apiFetch(`/api/chat/conversations/${conversationId}`);
}

export function createConversation(title) {
  return apiFetch('/api/chat/conversations', {
    method: 'POST',
    body: JSON.stringify({ title }),
  });
}

export function sendChatMessage(conversationId, text) {
  return apiFetch(`/api/chat/conversations/${conversationId}/messages`, {
    method: 'POST',
    body: JSON.stringify({ text }),
  });
}

export function updateConversationTitle(conversationId, title) {
  return apiFetch(`/api/chat/conversations/${conversationId}/title`, {
    method: 'PATCH',
    body: JSON.stringify({ title }),
  });
}

export function toggleConversationBookmark(conversationId) {
  return apiFetch(`/api/chat/conversations/${conversationId}/bookmark`, {
    method: 'POST',
  });
}

export function deleteConversation(conversationId) {
  return apiFetch(`/api/chat/conversations/${conversationId}`, {
    method: 'DELETE',
  });
}

export function refreshSuggestions(conversationId) {
  return apiFetch(`/api/chat/conversations/${conversationId}/suggestions/refresh`, {
    method: 'POST',
  });
}

export function uploadChatFile(conversationId, file) {
  const form = new FormData();
  form.append('file', file);
  return apiFetch(`/api/chat/conversations/${conversationId}/upload`, {
    method: 'POST',
    body: form,
  });
}
