# Architecture Overview

## System Design

AlgoDB Lab follows a clean monorepo architecture with clear separation between frontend and backend.

```
project-root/
├── backend/           # FastAPI backend API
├── frontend/          # React SPA
├── scripts/           # Setup and run scripts
├── docker/            # Docker configurations
└── docs/             # Documentation
```

## Backend Architecture

### Layered Structure

```
backend/app/
├── core/           # Configuration, Security, Database
├── models/         # SQLAlchemy ORM models
├── schemas/        # Pydantic request/response schemas
├── routers/        # API endpoint definitions
├── services/       # Business logic
└── main.py         # Application entry point
```

### Core Modules

- **config.py**: Environment-based settings
- **security.py**: JWT authentication, password hashing
- **database.py**: SQLAlchemy engine and session management

### Database Schema

- **users**: User accounts with hashed passwords
- **progress**: Topic completion tracking per user
- **quiz_attempts**: Quiz submissions and scores

## Frontend Architecture

### Component Structure

```
frontend/src/
├── components/       # Reusable UI components
├── layouts/           # Page layout wrappers
├── pages/
│   ├── dsa/         # DSA topic pages
│   └── dbms/         # DBMS topic pages
├── services/         # API client layer
└── styles/           # Global styles
```

### Key Components

- **TopicHeader**: Animated topic title with floating icon
- **MainLayout**: Global navigation and footer
- **SubjectLayout**: Sidebar + content area

## API Design

### REST Endpoints

**Authentication:**
- `POST /api/v1/auth/register` - Create new user
- `POST /api/v1/auth/login` - Authenticate user (returns JWT)
- `GET /api/v1/auth/me` - Get current user

**Progress:**
- `GET /api/v1/progress` - Get user progress
- `POST /api/v1/progress` - Save progress

**Quiz:**
- `POST /api/v1/quiz/submit` - Submit quiz answers
- `GET /api/v1/quiz/history` - Get quiz history

### Response Format

All endpoints return:
```json
{
  "success": true,
  "data": {},
  "error": null
}
```

## Technology Stack

- **Frontend**: React 18, TypeScript, TailwindCSS, Framer Motion
- **Backend**: FastAPI, SQLAlchemy, PostgreSQL
- **Auth**: JWT tokens with bcrypt password hashing
- **Testing**: Vitest, React Testing Library