# Poko AI

College study companion — React dashboard + FastAPI backend.

**New to this?** Read **[START-HERE.md](START-HERE.md)** first (plain-English guide).  
**Quick start on Windows:** run `start-dev.ps1`, then open http://localhost:5173

## Run locally (two terminals)

**1. Backend (FastAPI)**

```powershell
cd backend
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```

**2. Frontend (Vite)**

```powershell
npm install
npm run dev
```

Open http://localhost:5173 — the Vite dev server proxies `/api` to `http://127.0.0.1:8000`.

See [backend/README.md](backend/README.md) for API details and optional `OPENAI_API_KEY`.
