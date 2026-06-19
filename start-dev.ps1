
# Starts Poko AI backend + frontend in two separate terminal windows.
# Right-click → Run with PowerShell, or from project root: .\start-dev.ps1

$ErrorActionPreference = "Stop"
$root = $PSScriptRoot
$backend = Join-Path $root "backend"
$venvPython = Join-Path $backend ".venv\Scripts\python.exe"
$venvActivate = Join-Path $backend ".venv\Scripts\Activate.ps1"

Write-Host "Poko AI — starting dev servers..." -ForegroundColor Cyan

if (-not (Test-Path $venvPython)) {
    Write-Host "Backend not set up yet. Running one-time setup..." -ForegroundColor Yellow
    Set-Location $backend
    python -m venv .venv
    & $venvPython -m pip install -r requirements.txt
    Set-Location $root
}

if (-not (Test-Path (Join-Path $root "node_modules"))) {
    Write-Host "Installing frontend packages (npm install)..." -ForegroundColor Yellow
    Set-Location $root
    npm.cmd install
}

$backendCmd = @"
Set-Location '$backend'
& '$venvActivate'
Write-Host 'BACKEND running at http://127.0.0.1:8000' -ForegroundColor Green
Write-Host 'Press Ctrl+C to stop' -ForegroundColor DarkGray
uvicorn app.main:app --reload --host 127.0.0.1 --port 8000
"@

$frontendCmd = @"
Set-Location '$root'
Write-Host 'FRONTEND running at http://localhost:5173' -ForegroundColor Green
Write-Host 'Open that URL in your browser. Press Ctrl+C to stop.' -ForegroundColor DarkGray
npm.cmd run dev
"@

Start-Process powershell -ArgumentList "-NoExit", "-Command", $backendCmd
Start-Sleep -Seconds 2
Start-Process powershell -ArgumentList "-NoExit", "-Command", $frontendCmd

Write-Host ""
Write-Host "Two windows opened:" -ForegroundColor Cyan
Write-Host "  1) Backend  (FastAPI)  — keep open" -ForegroundColor White
Write-Host "  2) Frontend (Vite)     — keep open" -ForegroundColor White
Write-Host ""
Write-Host "Then open in browser: http://localhost:5173" -ForegroundColor Green
Write-Host "Health check:         http://127.0.0.1:8000/api/health" -ForegroundColor DarkGray
