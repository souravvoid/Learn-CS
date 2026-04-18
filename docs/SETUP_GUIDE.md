# Setup Guide

This guide covers setting up AlgoDB Lab on Linux (Fedora), MacOS, and Windows.

## Prerequisites

### All Platforms
- Python 3.10+
- Node.js 18+
- PostgreSQL 15+
- Git

### Fedora
```bash
sudo dnf install -y git python3 python3-pip nodejs npm postgresql postgresql-server
```

### Windows
- Install Python from python.org
- Install Node.js from nodejs.org
- Install Git
- Install PostgreSQL from postgresql.org

---

## Clone Project

```bash
git clone <repository-url>
cd algodb-lab
```

---

## Backend Setup

### Create Virtual Environment

**Linux/MacOS:**
```bash
cd backend
python3 -m venv .venv
source .venv/bin/activate
```

**Windows:**
```powershell
cd backend
python -m venv .venv
.\.venv\Scripts\Activate
```

### Install Dependencies

```bash
pip install --upgrade pip
pip install -r requirements.txt
```

### Configure Environment

```bash
cp .env.example .env
```

Edit `.env` with your database credentials:
```env
DATABASE_URL=postgresql://postgres:postgres@localhost:5432/algodblab
SECRET_KEY=your-secret-key-change-in-production
```

### Run Migrations

```bash
alembic upgrade head
```

### Start Backend

```bash
uvicorn app.main:app --host 0.0.0.0 --port 8000 --reload
```

---

## Frontend Setup

### Install Dependencies

```bash
cd frontend
npm install
```

### Start Frontend

```bash
npm run dev
```

Access at http://localhost:5173

---

## Using Docker (Optional)

### Start PostgreSQL Only

```bash
docker compose up -d postgres
```

### Full Stack

```bash
docker compose up --build
```

---

## Verification

### Test Backend Health

```bash
curl http://localhost:8000/api/health
```

Should return: `{"status":"healthy",...}`

### Test Frontend

Open http://localhost:5173 in browser.

### Register Test Account

1. Click "Get Started"
2. Fill in registration form
3. Submit

### Verify Login

1. Login with credentials
2. Dashboard should load

---

## Troubleshooting

### Port Already in Use

**Linux:**
```bash
ss -tulpn | grep 8000
kill <PID>
```

**Windows:**
```powershell
netstat -ano | findstr 8000
taskkill /PID <PID> /F
```

### Database Connection Failed

1. Verify PostgreSQL is running
2. Check DATABASE_URL in .env
3. Verify DB credentials

### Build Errors

```bash
cd frontend
rm -rf node_modules package-lock.json
npm install
```