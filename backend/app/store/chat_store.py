import copy
from datetime import datetime
from typing import Any
from uuid import uuid4

from app.data.seed import (
    CHAT_USER,
    CONVERSATIONS_SEED,
    DEFAULT_SUGGESTIONS,
    RECENT_CONVERSATIONS_SEED,
)

SUGGESTION_SETS = [
    DEFAULT_SUGGESTIONS,
    ["Give me a practice problem", "Explain step by step", "Show a real-world example"],
    ["Summarize in bullet points", "Compare two approaches", "What should I study next?"],
]


def _now_time() -> str:
    return datetime.now().strftime("%I:%M %p").lstrip("0")


def _stub_conversation(convo_id: str, title: str) -> dict[str, Any]:
    return {
        "id": convo_id,
        "title": title,
        "bookmarked": False,
        "messages": [
            {
                "id": 1,
                "sender": "ai",
                "text": (
                    f"Welcome back! This thread is about **{title.strip('.')}**.\n\n"
                    "Send a message and I'll help you study."
                ),
                "timestamp": _now_time(),
            }
        ],
    }


class ChatStore:
    def __init__(self) -> None:
        self.user = copy.deepcopy(CHAT_USER)
        self.conversations: dict[str, dict[str, Any]] = copy.deepcopy(CONVERSATIONS_SEED)
        self.recent = copy.deepcopy(RECENT_CONVERSATIONS_SEED)
        self._message_seq = 100
        self._suggestion_index = 0
        self._ensure_sidebar_conversations()
        self._init_metadata()

    def _init_metadata(self) -> None:
        for convo in self.conversations.values():
            convo.setdefault("bookmarked", False)
        for section in self.recent.values():
            for item in section:
                item.setdefault("bookmarked", False)

    def _ensure_sidebar_conversations(self) -> None:
        for section in self.recent.values():
            for item in section:
                if item["id"] not in self.conversations:
                    self.conversations[item["id"]] = _stub_conversation(
                        item["id"], item["title"]
                    )

    def _sync_sidebar_entry(self, conversation_id: str) -> None:
        convo = self.conversations[conversation_id]
        for section in self.recent.values():
            for item in section:
                if item["id"] == conversation_id:
                    item["title"] = convo["title"][:40] + (
                        "..." if len(convo["title"]) > 40 else ""
                    )
                    item["timestamp"] = _now_time()
                    item["bookmarked"] = convo.get("bookmarked", False)

    def _next_message_id(self) -> int:
        self._message_seq += 1
        return self._message_seq

    def list_conversations(self, query: str = "") -> dict[str, list]:
        recent = copy.deepcopy(self.recent)
        if not query.strip():
            return recent
        q = query.lower().strip()
        filtered: dict[str, list] = {}
        for section, items in recent.items():
            matches = [i for i in items if q in i["title"].lower()]
            if matches:
                filtered[section] = matches
        return filtered

    def get_conversation(self, conversation_id: str) -> dict[str, Any] | None:
        convo = self.conversations.get(conversation_id)
        if not convo:
            return None
        return copy.deepcopy(convo)

    def create_conversation(self, title: str | None = None) -> dict[str, Any]:
        convo_id = f"chat_{uuid4().hex[:8]}"
        display_title = title or "New conversation"
        convo = {
            "id": convo_id,
            "title": display_title,
            "bookmarked": False,
            "messages": [],
        }
        self.conversations[convo_id] = convo
        entry = {
            "id": convo_id,
            "title": display_title[:40] + ("..." if len(display_title) > 40 else ""),
            "timestamp": _now_time(),
            "bookmarked": False,
        }
        self.recent.setdefault("today", []).insert(0, entry)
        return copy.deepcopy(convo)

    def update_title(self, conversation_id: str, title: str) -> dict[str, Any]:
        convo = self.conversations.get(conversation_id)
        if not convo:
            raise KeyError(conversation_id)
        convo["title"] = title.strip()[:120] or convo["title"]
        self._sync_sidebar_entry(conversation_id)
        return copy.deepcopy(convo)

    def toggle_bookmark(self, conversation_id: str) -> dict[str, Any]:
        convo = self.conversations.get(conversation_id)
        if not convo:
            raise KeyError(conversation_id)
        convo["bookmarked"] = not convo.get("bookmarked", False)
        self._sync_sidebar_entry(conversation_id)
        return {
            "bookmarked": convo["bookmarked"],
            "recentConversations": self.list_conversations(),
        }

    def delete_conversation(self, conversation_id: str) -> dict[str, Any]:
        if conversation_id not in self.conversations:
            raise KeyError(conversation_id)
        del self.conversations[conversation_id]
        for section in self.recent.values():
            section[:] = [i for i in section if i["id"] != conversation_id]
        remaining = self.recent.get("today") or self.recent.get("yesterday") or []
        fallback_id = remaining[0]["id"] if remaining else None
        fallback = self.get_conversation(fallback_id) if fallback_id else None
        return {
            "recentConversations": self.list_conversations(),
            "conversation": fallback,
        }

    def refresh_suggestions(self, conversation_id: str) -> list[str]:
        self._suggestion_index = (self._suggestion_index + 1) % len(SUGGESTION_SETS)
        return list(SUGGESTION_SETS[self._suggestion_index])

    def add_message(
        self,
        conversation_id: str,
        user_text: str,
        first_name: str,
        ai_payload: dict[str, Any],
    ) -> dict[str, Any]:
        convo = self.conversations[conversation_id]
        user_msg = {
            "id": self._next_message_id(),
            "sender": "user",
            "text": user_text,
            "timestamp": _now_time(),
            "status": "sent",
        }
        ai_msg = {
            "id": self._next_message_id(),
            "timestamp": _now_time(),
            **ai_payload,
        }
        convo["messages"].extend([user_msg, ai_msg])

        if convo["title"] == "New conversation" and user_text.strip():
            convo["title"] = user_text.strip()[:60]

        self._sync_sidebar_entry(conversation_id)

        return {
            "userMessage": copy.deepcopy(user_msg),
            "aiMessage": copy.deepcopy(ai_msg),
            "conversation": copy.deepcopy(convo),
        }

    def build_upload_user_text(self, filename: str, size: int, preview: str) -> str:
        snippet = preview if len(preview) <= 1500 else preview[:1500] + "\n…(truncated)"
        return f"📎 Uploaded file: {filename} ({size:,} bytes)\n\n{snippet}"


chat_store = ChatStore()
