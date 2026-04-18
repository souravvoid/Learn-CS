# CS Learning Platform

A production-ready educational web platform for learning Data Structures & Algorithms (DSA) and Database Management Systems (DBMS) with visual explanations, step-by-step animations, and interactive quizzes.

## Features

- **DSA Topics**: Arrays, Stack, Queue, Linked List, Sorting with visual animations
- **DBMS Topics**: Introduction, Keys & Constraints, Joins, Normalization with diagrams
- **Visual Learning**: Step-by-step animations show how algorithms work internally
- **Code Examples**: Python, JavaScript, C++ implementations
- **Quiz System**: Interactive quizzes for each topic with scoring
- **Progress Tracking**: Save your learning progress
- **Clean API**: FastAPI backend with JWT authentication

## Tech Stack

### Frontend
- React 18
- TypeScript
- TailwindCSS
- Framer Motion
- React Router

### Backend
- FastAPI
- PostgreSQL
- SQLAlchemy
- JWT Authentication
- Pydantic

## Project Structure

```
project-root/
├── backend/           # FastAPI backend
│   ├── app/
│   │   ├── core/     # Config, Security, Database
│   │   ├── models/   # SQLAlchemy models
│   │   ├── schemas/  # Pydantic schemas
│   │   ├── routers/  # API endpoints
│   │   └── services/# Business logic
│   ├── alembic/      # Database migrations
│   └── requirements.txt
├── frontend/         # React frontend
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   │   ├── dsa/     # DSA topic pages
│   │   │   └── dbms/    # DBMS topic pages
│   │   ├── services/ # API client
│   │   └── layouts/ # Page layouts
│   └── package.json
├── scripts/         # Setup and run scripts
├── docker/          # Docker configurations
├── Makefile        # Build commands
└── README.md
```

## Getting Started

### Prerequisites

- Node.js 18+
- Python 3.9+
- PostgreSQL 15+

### Installation

#### Using Make (Linux/MacOS/Windows with WSL)

```bash
make setup
```

#### Manual Setup

**Backend:**
```bash
cd backend
python -m venv venv
source venv/bin/activate  # Linux/MacOS
# or: venv\Scripts\activate  # Windows
pip install -r requirements.txt
```

**Frontend:**
```bash
cd frontend
npm install
```

### Running

```bash
# Terminal 1 - Backend
cd backend
source venv/bin/activate
python -m uvicorn app.main:app --host 0.0.0.0 --port 8000 --reload

# Terminal 2 - Frontend
cd frontend
npm run dev
```

Then open http://localhost:5173

## API Endpoints

### Authentication
- `POST /api/v1/auth/register` - Register new user
- `POST /api/v1/auth/login` - Login (returns JWT tokens)
- `GET /api/v1/auth/me` - Get current user

### Progress
- `GET /api/v1/progress` - Get user progress
- `POST /api/v1/progress` - Save progress

### Quiz
- `POST /api/v1/quiz/submit` - Submit quiz answers
- `GET /api/v1/quiz/history` - Get quiz history

### Health
- `GET /api/v1/health` - Health check

## Database Schema

### Users Table
- id (PK)
- email (unique)
- username (unique)
- hashed_password
- full_name
- is_active
- created_at

### Progress Table
- id (PK)
- user_id (FK)
- subject (dsa/dbms)
- topic_id
- completed
- score
- time_spent

### Quiz Attempts Table
- id (PK)
- user_id (FK)
- topic_id
- subject
- score
- correct_answers
- created_at

## Content Structure

Each topic page follows the same structure:
1. **Concept** - What the concept is
2. **Visualize** - Interactive step-by-step visualization
3. **Code** - Implementation examples
4. **Quiz** - Test your understanding

## Future Roadmap

- [ ] More DSA topics (Trees, Graphs, Dynamic Programming)
- [ ] More DBMS topics (Indexing, Transactions, ACID)
- [ ] Code execution sandbox
- [ ] SQL practice environment
- [ ] User profiles and achievements
- [ ] Leaderboard

## License

MIT