#!/bin/bash
set -e

echo "=== Setting up CS Learning Platform ==="

# Create .env file if it doesn't exist
if [ ! -f "backend/.env" ]; then
    cp .env.example backend/.env
    echo "Created backend/.env from .env.example"
fi

# Install backend dependencies
echo "Installing backend dependencies..."
cd backend
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt

# Install frontend dependencies
echo "Installing frontend dependencies..."
cd ../frontend
npm install

echo "=== Setup complete! ==="
echo "Run './scripts/run.sh' to start the application"