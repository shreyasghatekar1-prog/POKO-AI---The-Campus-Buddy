# Start here (beginner guide)

You already have FastAPI connected to your website. You do **not** need to write more integration code for the basics — you only need to **run two programs at the same time**.

---

## The simple mental model

Think of your app as a **restaurant**:

| Part | What it is | In your project |
|------|------------|-----------------|
| **Frontend** | The dining room — what guests *see* (buttons, charts, chat UI) | React app in `src/` |
| **Backend** | The kitchen — prepares *data* (dashboard numbers, AI replies) | FastAPI in `backend/` |

The browser only talks to the **frontend** (port **5173**).  
The frontend secretly asks the **backend** (port **8000**) for data.

If the kitchen (backend) is closed, the dining room still opens but menus are empty → you see errors like “Could not load dashboard”.

**Both must be running** while you develop.

---

## What “responsive” means here

- **Before:** Numbers and chat text were hard-coded inside React files (fake/static).
- **Now:** React **asks the server** for fresh data when you open Dashboard or Chat.
- When you **send a chat message**, the backend **creates the AI reply** and sends it back.

That is the integration — already wired in `src/api/` and `backend/app/`.

---

## One-time setup (do this once)

Open a terminal in Cursor: **Terminal → New Terminal**, then run each block.

### Step 1 — Check Node.js

```powershell
node -v
npm -v
```

You should see version numbers (e.g. `v24.x` and `11.x`).  
If `npm` is not recognized: **restart Cursor** completely, then try again.

### Step 2 — Install frontend packages

```powershell
cd "C:\Users\subod\OneDrive\Documents\GitHub\Poko-AI"
npm install
```

### Step 3 — Set up Python backend

```powershell
cd "C:\Users\subod\OneDrive\Documents\GitHub\Poko-AI\backend"
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
```

You should see `(venv)` or `(.venv)` at the start of your terminal line after activate.

---

## Every time you work on the app (daily)

You need **two terminals**. Easiest way:

### Option A — Double-click script (easiest)

1. In File Explorer, go to your project folder `Poko-AI`
2. Right-click `start-dev.ps1` → **Run with PowerShell**
3. Two black windows open — **leave both open**
4. In your browser, open: **http://localhost:5173**

### Option B — Manual (two terminals in Cursor)

**Terminal 1 — Backend (kitchen)**

```powershell
cd "C:\Users\subod\OneDrive\Documents\GitHub\Poko-AI\backend"
.\.venv\Scripts\Activate.ps1
uvicorn app.main:app --reload --port 8000
```

Wait until you see: `Uvicorn running on http://127.0.0.1:8000`

**Terminal 2 — Frontend (dining room)**

```powershell
cd "C:\Users\subod\OneDrive\Documents\GitHub\Poko-AI"
npm run dev
```

Wait until you see: `Local: http://localhost:5173/`

**Browser:** open **http://localhost:5173**

---

## How to know it’s working

1. **Backend OK** — open http://127.0.0.1:8000/api/health  
   You should see: `{"status":"ok","service":"poko-ai-api"}`

2. **Dashboard OK** — click **Dashboard** in the sidebar  
   Charts, deadlines, and attendance load (no red error screen).

3. **Chat OK** — click **Chat with AI**, type a message, press Enter  
   You get a reply (built-in study helper, or OpenAI if you add a key).

4. **API docs** (optional) — http://127.0.0.1:8000/docs  
   Interactive list of all backend URLs.

---

## Common problems

| Problem | Fix |
|---------|-----|
| **`npm.ps1 cannot be loaded`** (scripts disabled) | Use **`npm.cmd install`** and **`npm.cmd run dev`** instead of `npm`, **or** run once: `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned` |
| `npm` not recognized | Restart Cursor; or reinstall Node from https://nodejs.org |
| `python` not recognized | Install Python from https://python.org (check “Add to PATH”) |
| Dashboard says “Could not load” | Terminal 1 (backend) is not running |
| Chat sends but no reply / error | Same — start backend on port 8000 |
| **`WinError 10013`** on port 8000 | Port **8000 is already in use** — an old backend is still running. See fix below |
| Port already in use | Close old terminal windows; or restart PC |
| Script won’t run | In PowerShell: `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned` |

### Fix: `WinError 10013` when starting uvicorn

This almost always means **port 8000 is already taken** (often a backend you started earlier and forgot about).

**Option A — Use the server that is already running**

Open http://127.0.0.1:8000/api/health in your browser. If you see `"status":"ok"`, the backend is fine — you only need `npm.cmd run dev` for the frontend.

**Option B — Stop the old process, then start again**

In PowerShell:

```powershell
netstat -ano | findstr ":8000"
```

Note the last number on the `LISTENING` line (the PID), then:

```powershell
taskkill /PID <that-number> /F
```

Then run uvicorn again.

**Option C — Use a different port**

```powershell
uvicorn app.main:app --reload --port 8001
```

If you use 8001, change `vite.config.js` proxy `target` to `http://127.0.0.1:8001`.

---

## Folder map (what lives where)

```
Poko-AI/
├── src/                 ← Website UI (React)
│   ├── pages/           ← Dashboard, AIChat screens
│   └── api/             ← Code that calls the backend
├── backend/
│   └── app/
│       ├── main.py      ← FastAPI entry point
│       └── routers/     ← /api/dashboard and /api/chat routes
├── start-dev.ps1        ← Starts both servers (Windows)
└── START-HERE.md        ← This file
```

---

## Optional: smarter AI replies

1. Copy `backend/.env.example` to `backend/.env`
2. Add your OpenAI key: `OPENAI_API_KEY=sk-...`
3. Restart the backend terminal

Without a key, the app still works with built-in study-topic answers.

---

## What to do next (learning path)

1. Run the app successfully once (follow steps above).
2. Change a number in `backend/app/data/seed.py` → refresh Dashboard → see it update.
3. Send a chat message → watch Network tab in browser DevTools (F12) for `/api/chat/...` calls.

When you’re ready for database, login, or deployment, say what you want and we can add it step by step.
