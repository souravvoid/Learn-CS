import json
from sqlalchemy.orm import Session
from app.models.quiz import QuizAttempt
from app.schemas.quiz import QuizSubmit, QuizAnswer
from fastapi import HTTPException, status


class QuizService:
    @staticmethod
    def submit_quiz(
        db: Session,
        user_id: int,
        quiz_data: QuizSubmit
    ) -> QuizAttempt:
        correct_count = sum(1 for answer in quiz_data.answers if answer.is_correct)
        total_questions = len(quiz_data.answers)
        score = (correct_count / total_questions * 100) if total_questions > 0 else 0.0

        answers_json = json.dumps([
            {"question_id": a.question_id, "answer": a.answer, "is_correct": a.is_correct}
            for a in quiz_data.answers
        ])

        attempt = QuizAttempt(
            user_id=user_id,
            topic_id=quiz_data.topic_id,
            subject=quiz_data.subject,
            score=score,
            total_questions=total_questions,
            correct_answers=correct_count,
            answers_json=answers_json,
            completed=True
        )
        db.add(attempt)
        db.commit()
        db.refresh(attempt)
        return attempt

    @staticmethod
    def get_user_quiz_history(
        db: Session,
        user_id: int,
        subject: str = None,
        topic_id: str = None
    ) -> list[QuizAttempt]:
        query = db.query(QuizAttempt).filter(
            QuizAttempt.user_id == user_id,
            QuizAttempt.completed == True
        )
        if subject:
            query = query.filter(QuizAttempt.subject == subject)
        if topic_id:
            query = query.filter(QuizAttempt.topic_id == topic_id)
        return query.order_by(QuizAttempt.created_at.desc()).all()

    @staticmethod
    def get_latest_attempt(
        db: Session,
        user_id: int,
        topic_id: str,
        subject: str
    ) -> QuizAttempt:
        return db.query(QuizAttempt).filter(
            QuizAttempt.user_id == user_id,
            QuizAttempt.topic_id == topic_id,
            QuizAttempt.subject == subject,
            QuizAttempt.completed == True
        ).order_by(QuizAttempt.created_at.desc()).first()