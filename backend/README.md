# Poko AI — FastAPI backend

REST API for the **Dashboard** and **Chat with AI** tabs.

## Setup

```powershell
cd backend
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
copy .env.example .env
```

## Run

```powershell
uvicorn app.main:app --reload --host 127.0.0.1 --port 8000
```

API docs: http://127.0.0.1:8000/docs

## Endpoints

| Method | Path | Description |
|--------|------|-------------|
| GET | `/api/health` | Health check |
| GET | `/api/dashboard` | Full dashboard payload |
| GET | `/api/chat/bootstrap` | Chat page initial state |
| GET | `/api/chat/conversations/{id}` | Single conversation |
| POST | `/api/chat/conversations` | New conversation |
| POST | `/api/chat/conversations/{id}/messages` | Send message, get AI reply |

## Optional OpenAI

Set `OPENAI_API_KEY` in `backend/.env` for real LLM replies. Without it, the server uses built-in study-topic responses (DP, Fibonacci, DBMS, etc.).
