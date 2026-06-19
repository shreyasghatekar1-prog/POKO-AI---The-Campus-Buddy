from fastapi import APIRouter, File, HTTPException, Query, UploadFile

from app.data.seed import DEFAULT_SUGGESTIONS
from app.schemas.chat import CreateConversationRequest, SendMessageRequest, UpdateTitleRequest
from app.services.ai import generate_ai_reply
from app.services.file_parser import extract_text_preview, validate_file
from app.store.chat_store import chat_store

router = APIRouter(prefix="/api/chat", tags=["chat"])


def _default_conversation_id() -> str | None:
    if chat_store.recent.get("today"):
        return chat_store.recent["today"][0]["id"]
    for section in chat_store.recent.values():
        if section:
            return section[0]["id"]
    return None


@router.get("/bootstrap")
async def chat_bootstrap():
    default_id = _default_conversation_id()
    conversation = chat_store.get_conversation(default_id) if default_id else None
    return {
        "currentUser": chat_store.user,
        "notifications": {"count": 3},
        "recentConversations": chat_store.list_conversations(),
        "currentConversation": conversation,
        "suggestionPills": DEFAULT_SUGGESTIONS,
        "inputPlaceholder": "Ask Poko AI anything...",
    }


@router.get("/conversations")
def list_conversations(q: str = Query(default="")):
    return {"recentConversations": chat_store.list_conversations(q)}


@router.get("/conversations/{conversation_id}")
def get_conversation(conversation_id: str):
    conversation = chat_store.get_conversation(conversation_id)
    if not conversation:
        raise HTTPException(status_code=404, detail="Conversation not found")
    return {"conversation": conversation}


@router.post("/conversations")
def create_conversation(body: CreateConversationRequest):
    conversation = chat_store.create_conversation(body.title)
    return {
        "conversation": conversation,
        "recentConversations": chat_store.list_conversations(),
    }


@router.patch("/conversations/{conversation_id}/title")
def update_conversation_title(conversation_id: str, body: UpdateTitleRequest):
    try:
        conversation = chat_store.update_title(conversation_id, body.title)
    except KeyError:
        raise HTTPException(status_code=404, detail="Conversation not found") from None
    return {
        "conversation": conversation,
        "recentConversations": chat_store.list_conversations(),
    }


@router.post("/conversations/{conversation_id}/bookmark")
def toggle_bookmark(conversation_id: str):
    try:
        return chat_store.toggle_bookmark(conversation_id)
    except KeyError:
        raise HTTPException(status_code=404, detail="Conversation not found") from None


@router.delete("/conversations/{conversation_id}")
def delete_conversation(conversation_id: str):
    try:
        return chat_store.delete_conversation(conversation_id)
    except KeyError:
        raise HTTPException(status_code=404, detail="Conversation not found") from None


@router.post("/conversations/{conversation_id}/suggestions/refresh")
def refresh_suggestions(conversation_id: str):
    if conversation_id not in chat_store.conversations:
        raise HTTPException(status_code=404, detail="Conversation not found")
    pills = chat_store.refresh_suggestions(conversation_id)
    return {"suggestionPills": pills}


@router.post("/conversations/{conversation_id}/upload")
async def upload_file(conversation_id: str, file: UploadFile = File(...)):
    if conversation_id not in chat_store.conversations:
        raise HTTPException(status_code=404, detail="Conversation not found")

    filename = file.filename or "upload.txt"
    data = await file.read()
    try:
        validate_file(filename, len(data))
        preview = extract_text_preview(filename, data)
    except ValueError as exc:
        raise HTTPException(status_code=400, detail=str(exc)) from exc

    user_text = chat_store.build_upload_user_text(filename, len(data), preview)
    ai_payload = await generate_ai_reply(
        f"The student uploaded `{filename}`. Help them study it. File preview:\n{preview}",
        chat_store.user.get("firstName", "there"),
    )
    result = chat_store.add_message(
        conversation_id,
        user_text,
        chat_store.user["firstName"],
        ai_payload,
    )
    return {
        **result,
        "upload": {"filename": filename, "size": len(data)},
        "suggestionPills": [
            "Summarize this file",
            "Create flashcards from it",
            "Quiz me on this content",
        ],
        "recentConversations": chat_store.list_conversations(),
    }


@router.post("/conversations/{conversation_id}/messages")
async def send_message(conversation_id: str, body: SendMessageRequest):
    if conversation_id not in chat_store.conversations:
        raise HTTPException(status_code=404, detail="Conversation not found")

    ai_payload = await generate_ai_reply(
        body.text,
        chat_store.user.get("firstName", "there"),
    )
    result = chat_store.add_message(
        conversation_id,
        body.text,
        chat_store.user["firstName"],
        ai_payload,
    )
    return {
        **result,
        "suggestionPills": chat_store.refresh_suggestions(conversation_id),
        "recentConversations": chat_store.list_conversations(),
    }
