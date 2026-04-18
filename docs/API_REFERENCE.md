# API Reference

## Base URL

```
http://localhost:8000/api/v1
```

## Authentication Endpoints

### POST /auth/register
Create a new user account.

**Request:**
```json
{
  "email": "user@example.com",
  "username": "johndoe",
  "password": "securepassword",
  "full_name": "John Doe"
}
```

**Response:**
```json
{
  "id": 1,
  "email": "user@example.com",
  "username": "johndoe",
  "full_name": "John Doe",
  "is_active": true,
  "created_at": "2024-01-01T00:00:00Z"
}
```

### POST /auth/login
Authenticate user and get JWT tokens.

**Request:** Form data (application/x-www-form-urlencoded)
- username: email address
- password: password

**Response:**
```json
{
  "access_token": "eyJ...",
  "refresh_token": "eyJ...",
  "token_type": "bearer"
}
```

### GET /auth/me
Get current authenticated user. Requires Bearer token.

**Headers:** `Authorization: Bearer <access_token>`

**Response:**
```json
{
  "id": 1,
  "email": "user@example.com",
  "username": "johndoe"
}
```

## Progress Endpoints

### GET /progress
Get user progress. Requires authentication.

**Query Parameters:**
- `subject` (optional): Filter by "dsa" or "dbms"

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "user_id": 1,
      "subject": "dsa",
      "topic_id": "arrays",
      "completed": true,
      "score": 100.0,
      "time_spent": 300
    }
  ],
  "error": null
}
```

### POST /progress
Save progress for a topic.

**Request:**
```json
{
  "subject": "dsa",
  "topic_id": "arrays",
  "completed": true,
  "score": 100.0,
  "time_spent": 300
}
```

## Quiz Endpoints

### POST /quiz/submit
Submit quiz answers.

**Request:**
```json
{
  "topic_id": "arrays",
  "subject": "dsa",
  "answers": [
    {
      "question_id": "q1",
      "answer": "O(1)",
      "is_correct": true
    }
  ]
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": 1,
    "score": 80.0,
    "total_questions": 5,
    "correct_answers": 4
  },
  "error": null
}
```

### GET /quiz/history
Get user's quiz history.

**Query Parameters:**
- `subject` (optional): Filter by subject
- `topic_id` (optional): Filter by topic

## Health Check

### GET /health
Check API health status.

**Response:**
```json
{"status": "healthy", "message": "CS Learning Platform API is running"}
```