from sqlalchemy.orm import Session
from app.models.progress import Progress
from app.schemas.progress import ProgressCreate, ProgressUpdate
from fastapi import HTTPException, status


class ProgressService:
    @staticmethod
    def get_user_progress(db: Session, user_id: int, subject: str = None) -> list[Progress]:
        query = db.query(Progress).filter(Progress.user_id == user_id)
        if subject:
            query = query.filter(Progress.subject == subject)
        return query.all()

    @staticmethod
    def get_topic_progress(db: Session, user_id: int, topic_id: str, subject: str) -> Progress:
        return db.query(Progress).filter(
            Progress.user_id == user_id,
            Progress.topic_id == topic_id,
            Progress.subject == subject
        ).first()

    @staticmethod
    def create_or_update_progress(
        db: Session,
        user_id: int,
        progress_data: ProgressCreate
    ) -> Progress:
        existing = db.query(Progress).filter(
            Progress.user_id == user_id,
            Progress.topic_id == progress_data.topic_id,
            Progress.subject == progress_data.subject
        ).first()

        if existing:
            if progress_data.completed is not None:
                existing.completed = progress_data.completed
            if progress_data.score is not None:
                existing.score = progress_data.score
            if progress_data.time_spent is not None:
                existing.time_spent += progress_data.time_spent
            db.commit()
            db.refresh(existing)
            return existing

        new_progress = Progress(
            user_id=user_id,
            subject=progress_data.subject,
            topic_id=progress_data.topic_id,
            completed=progress_data.completed,
            score=progress_data.score,
            time_spent=progress_data.time_spent
        )
        db.add(new_progress)
        db.commit()
        db.refresh(new_progress)
        return new_progress

    @staticmethod
    def update_progress(
        db: Session,
        user_id: int,
        topic_id: str,
        subject: str,
        update_data: ProgressUpdate
    ) -> Progress:
        progress = db.query(Progress).filter(
            Progress.user_id == user_id,
            Progress.topic_id == topic_id,
            Progress.subject == subject
        ).first()

        if not progress:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Progress not found"
            )

        if update_data.completed is not None:
            progress.completed = update_data.completed
        if update_data.score is not None:
            progress.score = update_data.score
        if update_data.time_spent is not None:
            progress.time_spent += update_data.time_spent

        db.commit()
        db.refresh(progress)
        return progress