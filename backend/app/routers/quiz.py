from fastapi import APIRouter, Depends, Query
from sqlalchemy.orm import Session
from typing import Optional

from app.core.database import get_db
from app.core.security import get_current_active_user
from app.schemas.quiz import QuizSubmit, QuizAttemptResponse, QuizHistoryResponse
from app.services.quiz_service import QuizService
from app.models.user import User

router = APIRouter(prefix="/quiz", tags=["Quiz"])


@router.post("/submit", response_model=dict)
def submit_quiz(
    quiz_data: QuizSubmit,
    current_user: User = Depends(get_current_active_user),
    db: Session = Depends(get_db)
):
    attempt = QuizService.submit_quiz(db, current_user.id, quiz_data)
    return {
        "success": True,
        "data": QuizAttemptResponse.model_validate(attempt),
        "error": None
    }


@router.get("/history", response_model=dict)
def get_quiz_history(
    subject: Optional[str] = Query(None),
    topic_id: Optional[str] = Query(None),
    current_user: User = Depends(get_current_active_user),
    db: Session = Depends(get_db)
):
    history = QuizService.get_user_quiz_history(db, current_user.id, subject, topic_id)
    return {
        "success": True,
        "data": [QuizAttemptResponse.model_validate(a) for a in history],
        "error": None
    }


@router.get("/latest/{topic_id}", response_model=dict)
def get_latest_quiz(
    topic_id: str,
    subject: str = Query(...),
    current_user: User = Depends(get_current_active_user),
    db: Session = Depends(get_db)
):
    attempt = QuizService.get_latest_attempt(db, current_user.id, topic_id, subject)
    if not attempt:
        return {"success": True, "data": None, "error": None}
    return {
        "success": True,
        "data": QuizAttemptResponse.model_validate(attempt),
        "error": None
    }