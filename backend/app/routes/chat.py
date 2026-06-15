from fastapi import APIRouter, HTTPException, status
from google.genai.errors import APIError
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
        500: {"description": "Missing server configuration (API Key)"},
        502: {"description": "Error communicating with Google Gemini API"}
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
        if "GEMINI_API_KEY" in error_msg:
            raise HTTPException(
                status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
                detail="Gemini API Key configuration is missing on the server. Please set the GEMINI_API_KEY in the env variables."
            )
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=error_msg
        )
        
    except APIError as e:
        # Handles errors raised directly from Google Gemini API
        raise HTTPException(
            status_code=status.HTTP_502_BAD_GATEWAY,
            detail=f"Google Gemini API error: {e.message if hasattr(e, 'message') else str(e)}"
        )
        
    except Exception as e:
        # Catch-all for other unexpected backend runtime errors
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"An unexpected server error occurred: {str(e)}"
        )
