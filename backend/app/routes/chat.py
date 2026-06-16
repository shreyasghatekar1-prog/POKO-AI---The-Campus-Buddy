import httpx
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List
from google.genai.errors import APIError
from app.core.database import get_db
from app.models.database_models import Chat, Message
from app.models.schemas import ChatResponse as DBChatResponse, ChatCreate, MessageResponse, MessageCreate
from app.models.chat_models import ChatRequest, ChatResponse
from app.services.gemini_service import gemini_service

router = APIRouter()

@router.get("/health", status_code=status.HTTP_200_OK)
def health_check():
    """
    Checks backend health.
    Returns status: healthy if the server is running.
    """
    return {
        "status": "healthy",
        "service": "Poko AI Backend"
    }

@router.post(
    "/chat", 
    response_model=ChatResponse, 
    status_code=status.HTTP_200_OK,
    responses={
        400: {"description": "Invalid prompt or message validation failed"},
        401: {"description": "Invalid Gemini API key configuration"},
        500: {"description": "Missing server configuration (API Key)"},
        502: {"description": "Error communicating with Google Gemini API or network failure"}
    }
)
def chat_with_ai(request: ChatRequest):
    """
    Sends a message prompt to Poko AI (Gemini 2.5 Flash) and returns its response.
    """
    try:
        reply = gemini_service.generate_response(request.message)
        return ChatResponse(response=reply)
        
    except ValueError as e:
        # Handles missing API key or input validation errors
        error_msg = str(e)
        if "GEMINI_API_KEY" in error_msg or "not configured" in error_msg.lower():
            raise HTTPException(
                status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
                detail="Gemini API Key configuration is missing or set to placeholder on the server. Please check the env variables."
            )
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=error_msg
        )
        
    except APIError as e:
        # Handles errors raised directly from Google Gemini API
        error_str = str(e)
        # Check if the API key is invalid
        if "API_KEY_INVALID" in error_str or "invalid" in error_str.lower() or (hasattr(e, 'code') and e.code == 400):
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Invalid Gemini API key provided. Please verify your GEMINI_API_KEY configuration."
            )
        raise HTTPException(
            status_code=status.HTTP_502_BAD_GATEWAY,
            detail=f"Google Gemini API error: {e.message if hasattr(e, 'message') else error_str}"
        )
        
    except (httpx.RequestError, httpx.HTTPError) as e:
        # Handles network issues when communicating with Gemini API
        raise HTTPException(
            status_code=status.HTTP_502_BAD_GATEWAY,
            detail=f"Network failure communicating with Gemini API: {str(e)}"
        )
        
    except Exception as e:
        # Catch-all for other unexpected backend runtime errors
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"An unexpected server error occurred: {str(e)}"
        )

@router.get("/chat/test-connection", status_code=status.HTTP_200_OK)
def test_connection():
    """
    Sends a test request 'Hello Gemini' to verify that the Gemini API integration is functional.
    """
    try:
        reply = gemini_service.test_gemini_connection()
        return {
            "status": "success",
            "message": "Successfully connected to Gemini API",
            "response": reply
        }
    except ValueError as e:
        error_msg = str(e)
        if "GEMINI_API_KEY" in error_msg or "not configured" in error_msg.lower():
            raise HTTPException(
                status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
                detail="Gemini API Key configuration is missing or set to placeholder on the server."
            )
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=error_msg
        )
    except APIError as e:
        error_str = str(e)
        if "API_KEY_INVALID" in error_str or "invalid" in error_str.lower() or (hasattr(e, 'code') and e.code == 400):
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Invalid Gemini API key provided. Please verify your GEMINI_API_KEY configuration."
            )
        raise HTTPException(
            status_code=status.HTTP_502_BAD_GATEWAY,
            detail=f"Google Gemini API error: {e.message if hasattr(e, 'message') else error_str}"
        )
    except (httpx.RequestError, httpx.HTTPError) as e:
        raise HTTPException(
            status_code=status.HTTP_502_BAD_GATEWAY,
            detail=f"Network failure communicating with Gemini API: {str(e)}"
        )
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"An unexpected connection test error occurred: {str(e)}"
        )

# ── DATABASE PERSISTED CHAT ROUTES ──

@router.get("/chats", response_model=List[DBChatResponse])
def get_chats(db: Session = Depends(get_db)):
    """
    Get all chat sessions for user 1.
    """
    chats = db.query(Chat).filter(Chat.user_id == 1).order_by(Chat.created_at.desc()).all()
    # Populate messages list for each chat response schema compatibility
    for chat in chats:
        chat.messages = db.query(Message).filter(Message.chat_id == chat.id).order_by(Message.created_at.asc()).all()
    return chats

@router.get("/chats/{chat_id}", response_model=DBChatResponse)
def get_chat(chat_id: int, db: Session = Depends(get_db)):
    """
    Get a specific chat session with message history.
    """
    chat = db.query(Chat).filter(Chat.id == chat_id, Chat.user_id == 1).first()
    if not chat:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Chat session {chat_id} not found."
        )
    chat.messages = db.query(Message).filter(Message.chat_id == chat_id).order_by(Message.created_at.asc()).all()
    return chat

@router.post("/chats", response_model=DBChatResponse, status_code=status.HTTP_201_CREATED)
def create_chat(chat_data: ChatCreate, db: Session = Depends(get_db)):
    """
    Create a new chat session.
    """
    db_chat = Chat(user_id=1, title=chat_data.title)
    db.add(db_chat)
    db.commit()
    db.refresh(db_chat)
    db_chat.messages = []
    return db_chat

@router.post("/chats/{chat_id}/messages", response_model=MessageResponse, status_code=status.HTTP_201_CREATED)
def add_chat_message(chat_id: int, message_data: MessageCreate, db: Session = Depends(get_db)):
    """
    Add a new message (user) to a chat session, generate Gemini AI response,
    persist both messages to the database, and return the AI response message.
    """
    chat = db.query(Chat).filter(Chat.id == chat_id, Chat.user_id == 1).first()
    if not chat:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Chat session {chat_id} not found."
        )
    
    # 1. Persist the user message
    user_msg = Message(
        chat_id=chat_id,
        sender="user",
        text=message_data.text
    )
    db.add(user_msg)
    db.commit()
    db.refresh(user_msg)

    # Update chat title if it's the default "Dynamic Programming Explanation" or placeholder
    # Or update title if it's currently a placeholder or empty
    if chat.title in ["New Chat", "Dynamic Programming Explanation", ""] or chat.title.startswith("New conversation"):
        chat.title = message_data.text[:40] + ("..." if len(message_data.text) > 40 else "")
        db.commit()

    # 2. Get Gemini reply and persist AI message
    try:
        reply = gemini_service.generate_response(message_data.text)
    except Exception as e:
        reply = f"Sorry, I encountered an error communicating with Gemini: {str(e)}"
    
    ai_msg = Message(
        chat_id=chat_id,
        sender="ai",
        text=reply
    )
    db.add(ai_msg)
    db.commit()
    db.refresh(ai_msg)

    return ai_msg

