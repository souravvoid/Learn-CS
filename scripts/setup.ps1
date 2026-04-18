# Setup script for Windows (PowerShell)

Write-Host "=== Setting up CS Learning Platform ==="

# Create .env file if it doesn't exist
if (-not (Test-Path "backend/.env")) {
    Copy-Item ".env.example" "backend/.env"
    Write-Host "Created backend/.env from .env.example"
}

# Install backend dependencies
Write-Host "Installing backend dependencies..."
Set-Location backend
python -m venv venv
& .\venv\Scripts\Activate.ps1
pip install -r requirements.txt

# Install frontend dependencies
Set-Location ..\frontend
npm install

Write-Host "=== Setup complete! ==="
Write-Host "Run '.\scripts\run.ps1' to start the application"