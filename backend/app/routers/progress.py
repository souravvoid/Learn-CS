from fastapi import APIRouter, Depends, HTTPException, status, Query
from sqlalchemy.orm import Session
from typing import Optional

from app.core.database import get_db
from app.core.security import get_current_active_user
from app.schemas.progress import ProgressCreate, ProgressUpdate, ProgressResponse
from app.services.progress_service import ProgressService
from app.models.user import User

router = APIRouter(prefix="/progress", tags=["Progress"])


@router.get("", response_model=dict)
def get_progress(
    subject: Optional[str] = Query(None),
    current_user: User = Depends(get_current_active_user),
    db: Session = Depends(get_db)
):
    progress = ProgressService.get_user_progress(db, current_user.id, subject)
    return {
        "success": True,
        "data": [ProgressResponse.model_validate(p) for p in progress],
        "error": None
    }


@router.post("", response_model=dict)
def save_progress(
    progress_data: ProgressCreate,
    current_user: User = Depends(get_current_active_user),
    db: Session = Depends(get_db)
):
    progress = ProgressService.create_or_update_progress(db, current_user.id, progress_data)
    return {
        "success": True,
        "data": ProgressResponse.model_validate(progress),
        "error": None
    }


@router.get("/{topic_id}", response_model=dict)
def get_topic_progress(
    topic_id: str,
    subject: str = Query(...),
    current_user: User = Depends(get_current_active_user),
    db: Session = Depends(get_db)
):
    progress = ProgressService.get_topic_progress(db, current_user.id, topic_id, subject)
    if not progress:
        return {"success": True, "data": None, "error": None}
    return {
        "success": True,
        "data": ProgressResponse.model_validate(progress),
        "error": None
    }


@router.put("/{topic_id}", response_model=dict)
def update_topic_progress(
    topic_id: str,
    subject: str = Query(...),
    update_data: ProgressUpdate,
    current_user: User = Depends(get_current_active_user),
    db: Session = Depends(get_db)
):
    progress = ProgressService.update_progress(db, current_user.id, topic_id, subject, update_data)
    return {
        "success": True,
        "data": ProgressResponse.model_validate(progress),
        "error": None
    }