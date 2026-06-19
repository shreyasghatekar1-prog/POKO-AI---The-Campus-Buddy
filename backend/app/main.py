<<<<<<< Updated upstream
import uvicorn
from contextlib import asynccontextmanager
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.core.config import settings
from app.core.database import init_db

# Import routers
from app.routes.chat import router as chat_router
from app.routes.courses import router as courses_router
from app.routes.tasks import router as tasks_router
from app.routes.goals import router as goals_router
from app.routes.exams import router as exams_router
from app.routes.dashboard import router as dashboard_router
from app.routes.users import router as users_router

# Lifespan handler for startup database creation and seeding
@asynccontextmanager
async def lifespan(app: FastAPI):
    # Startup event: Validate Gemini API key configuration
    if not settings.gemini_api_key or not settings.gemini_api_key.strip() or settings.gemini_api_key in ["YOUR_API_KEY_HERE", "your_gemini_api_key_here"]:
        raise ValueError(
            "\n========================================================================\n"
            "CRITICAL CONFIGURATION ERROR:\n"
            "GEMINI_API_KEY is not configured in backend/.env or environmental variables.\n"
            "Please generate an API key from Google AI Studio and configure it as:\n"
            "GEMINI_API_KEY=YOUR_API_KEY_HERE\n"
            "========================================================================"
        )

    # Initialize database schema and seed initial mockups
    try:
        init_db()
    except Exception as e:
        print(f"Error during startup database initialization: {str(e)}")
    yield
    # Shutdown event: Add cleanup logic if necessary

# Initialize FastAPI application with OpenAPI metadata
app = FastAPI(
    title=settings.app_name,
    description="Backend API for Poko AI - An intelligent academic study companion for college students.",
    version="1.0.0",
    docs_url="/docs",
    redoc_url="/redoc",
    lifespan=lifespan
)

# Enable CORS (Cross-Origin Resource Sharing)
# Allows localhost frontend web application connection
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",  # Local Vite React frontend dev server
        "http://127.0.0.1:5173",
        "*"                       # Fallback to allow connection from external tests
=======
from dotenv import load_dotenv
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.routers import chat, dashboard

load_dotenv()

app = FastAPI(
    title="Poko AI API",
    description="Backend for Poko AI dashboard and chat",
    version="1.0.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
        "http://localhost:5174",
        "http://127.0.0.1:5174",
        "http://localhost:5175",
        "http://127.0.0.1:5175",
        "http://localhost:8080",
        "http://127.0.0.1:8080",
>>>>>>> Stashed changes
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

<<<<<<< Updated upstream
# Register routes
app.include_router(chat_router)
app.include_router(courses_router)
app.include_router(tasks_router)
app.include_router(goals_router)
app.include_router(exams_router)
app.include_router(dashboard_router)
app.include_router(users_router)

if __name__ == "__main__":
    uvicorn.run(
        "app.main:app",
        host="127.0.0.1",
        port=8000,
        reload=True
    )
=======
app.include_router(dashboard.router)
app.include_router(chat.router)


@app.get("/api/health")
def health():
    return {"status": "ok", "service": "poko-ai-api"}
>>>>>>> Stashed changes
