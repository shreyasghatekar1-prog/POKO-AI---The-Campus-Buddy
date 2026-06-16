import httpx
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
