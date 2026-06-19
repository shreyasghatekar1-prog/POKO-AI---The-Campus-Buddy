from dotenv import load_dotenv
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.routers import chat as chat_router, dashboard as dashboard_router
from app.routes import (
    tasks as tasks_router,
    goals as goals_router,
    chat as voice_chat_router,
    exams as exams_router,
    courses as courses_router,
    users as users_router,
)
from app.core.database import init_db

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
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.on_event("startup")
def startup_event():
    init_db()

app.include_router(dashboard_router.router)
app.include_router(chat_router.router)
app.include_router(tasks_router.router)
app.include_router(goals_router.router)
app.include_router(voice_chat_router.router)
app.include_router(exams_router.router)
app.include_router(courses_router.router)
app.include_router(users_router.router)


@app.get("/api/health")
def health():
    return {"status": "ok", "service": "poko-ai-api"}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("app.main:app", host="127.0.0.1", port=8000, reload=True)
