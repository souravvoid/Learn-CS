# Database Schema

## Users Table

Stores user account information.

| Column | Type | Constraints | Description |
|--------|------|-------------|--------------|
| id | INTEGER | PRIMARY KEY | Auto-increment |
| email | VARCHAR(255) | UNIQUE, NOT NULL | User email |
| username | VARCHAR(100) | UNIQUE, NOT NULL | Display name |
| hashed_password | VARCHAR(255) | NOT NULL | bcrypt hash |
| full_name | VARCHAR(255) | NULL | Full name |
| is_active | BOOLEAN | DEFAULT TRUE | Account status |
| is_superuser | BOOLEAN | DEFAULT FALSE | Admin flag |
| created_at | TIMESTAMP | DEFAULT NOW | Registration date |
| updated_at | TIMESTAMP | AUTO UPDATE | Last update |

## Progress Table

Tracks topic completion per user.

| Column | Type | Constraints | Description |
|--------|------|-------------|--------------|
| id | INTEGER | PRIMARY KEY | Auto-increment |
| user_id | INTEGER | FOREIGN KEY → users.id | Owner |
| subject | VARCHAR(50) | NOT NULL |dsa orbdbms |
| topic_id | VARCHAR(100) | NOT NULL | Topic identifier |
| completed | BOOLEAN | DEFAULT FALSE | Completion flag |
| score | FLOAT | DEFAULT 0 | Quiz score (0-100) |
| time_spent | INTEGER | DEFAULT 0 | Seconds spent |
| last_accessed | TIMESTAMP | DEFAULT NOW | Last view |

Unique constraint: (user_id, subject, topic_id)

## Quiz Attempts Table

Stores quiz submission history.

| Column | Type | Constraints | Description |
|--------|------|-------------|--------------|
| id | INTEGER | PRIMARY KEY | Auto-increment |
| user_id | INTEGER | FOREIGN KEY → users.id | Owner |
| topic_id | VARCHAR(100) | NOT NULL | Topic identifier |
| subject | VARCHAR(50) | NOT NULL |dsa orbdbms |
| score | FLOAT | DEFAULT 0 | Score percentage |
| total_questions | INTEGER | DEFAULT 0 | Question count |
| correct_answers | INTEGER | DEFAULT 0 | Correct count |
| answers_json | TEXT | NULL | JSON answer dump |
| completed | BOOLEAN | DEFAULT FALSE | Submission status |
| created_at | TIMESTAMP | DEFAULT NOW | Submission time |

---

## Entity Relationships

```
users
  ← (1:N) → progress
  ← (1:N) → quiz_attempts
```

## Indexes

- users: email, username
- progress: (user_id, subject, topic_id)
- quiz_attempts: (user_id, topic_id, created_at)