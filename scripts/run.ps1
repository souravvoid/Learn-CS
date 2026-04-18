# Run script for Windows (PowerShell)

Write-Host "=== Starting CS Learning Platform ==="

# Start backend
Write-Host "Starting backend..."
Set-Location backend
Start-Process powershell -ArgumentList "-Command", ".\venv\Scripts\python -m uvicorn app.main:app --host 0.0.0.0 --port 8000 --reload"

# Start frontend
Write-Host "Starting frontend..."
Set-Location ..\frontend
Start-Process powershell -ArgumentList "-Command", "npm run dev"

Write-Host "=== Platform running ==="
Write-Host "Frontend: http://localhost:5173"
Write-Host "Backend API: http://localhost:8000"
Write-Host "API Docs: http://localhost:8000/api/v1/docs"