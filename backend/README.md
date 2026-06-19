<<<<<<< Updated upstream
# Poko AI Backend - Phase 1

This is the backend API for **Poko AI**, an AI-powered student assistant platform built with FastAPI and Google Gemini 2.5 Flash. Phase 1 provides the core AI Chat service for academic guidance.

## Tech Stack
* **Framework**: FastAPI
* **Language**: Python 3.12+ (tested with Python 3.14.2)
* **SDK**: Google Gemini Python SDK (`google-genai`)
* **Environment management**: `python-dotenv` & `pydantic-settings`

---

## Installation & Setup

### 1. Create a Virtual Environment
Navigate to the `backend/` directory and create a virtual environment:
```bash
cd backend
python -m venv .venv
```

Activate the virtual environment:
* **Windows (PowerShell)**:
  ```powershell
  .venv\Scripts\Activate.ps1
  ```
* **Windows (CMD)**:
  ```cmd
  .venv\Scripts\activate.bat
  ```
* **Linux/macOS**:
  ```bash
  source .venv/bin/activate
  ```

### 2. Install Dependencies
Install all package dependencies:
```bash
pip install -r requirements.txt
```

### 3. Environment Configuration
Create a `.env` configuration file from the template:
```bash
cp .env.example .env
```

Open `.env` and set your Google Gemini API key:
```env
GEMINI_API_KEY=AIzaSy...
```

---

## Running Locally

To start the FastAPI server locally in reload mode:
```bash
python app/main.py
```
Or use Uvicorn command:
```bash
uvicorn app.main:app --reload
```

The server will be available at: **`http://127.0.0.1:8000/`**

### Interactive API Documentation
* **Swagger UI Docs**: [http://127.0.0.1:8000/docs](http://127.0.0.1:8000/docs)
* **ReDoc**: [http://127.0.0.1:8000/redoc](http://127.0.0.1:8000/redoc)

---

## API Documentation & Examples

### 1. Health Check
* **Endpoint**: `GET /health`
* **Description**: Verifies if the backend is running.
* **Request Command (cURL / PowerShell)**:
  ```bash
  curl http://127.0.0.1:8000/health
  ```
* **Response**:
  ```json
  {
    "status": "healthy",
    "service": "Poko AI Backend"
  }
  ```

### 2. Send Message to Chat
* **Endpoint**: `POST /chat`
* **Description**: Sends a query/prompt to Poko AI. Returns a student-focused, educational response.
* **Request Body**:
  ```json
  {
    "message": "Explain recursion simply."
  }
  ```
* **Request Command (cURL)**:
  ```bash
  curl -X POST http://127.0.0.1:8000/chat \
    -H "Content-Type: application/json" \
    -d '{"message": "Explain recursion simply."}'
  ```
* **Request Command (PowerShell)**:
  ```powershell
  Invoke-RestMethod -Uri "http://127.0.0.1:8000/chat" -Method Post -Headers @{"Content-Type"="application/json"} -Body '{"message": "Explain recursion simply."}'
  ```
* **Response**:
  ```json
  {
    "response": "Recursion is a programming technique where a function calls itself to solve a smaller version of the same problem..."
  }
  ```
=======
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
>>>>>>> Stashed changes
