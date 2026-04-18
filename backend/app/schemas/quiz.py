from pydantic import BaseModel
from typing import Optional, List
from datetime import datetime


class QuizAnswer(BaseModel):
    question_id: str
    answer: str
    is_correct: bool


class QuizSubmit(BaseModel):
    topic_id: str
    subject: str
    answers: List[QuizAnswer]


class QuizAttemptResponse(BaseModel):
    id: int
    user_id: int
    topic_id: str
    subject: str
    score: float
    total_questions: int
    correct_answers: int
    completed: bool
    created_at: datetime

    class Config:
        from_attributes = True


class QuizSubmitResponse(BaseModel):
    success: bool = True
    data: Optional[QuizAttemptResponse] = None
    error: Optional[str] = None


class QuizHistoryResponse(BaseModel):
    success: bool = True
    data: List[QuizAttemptResponse]
    error: Optional[str] = None