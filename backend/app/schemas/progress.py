from pydantic import BaseModel
from typing import Optional
from datetime import datetime


class ProgressBase(BaseModel):
    subject: str
    topic_id: str


class ProgressCreate(ProgressBase):
    completed: bool = False
    score: float = 0.0
    time_spent: int = 0


class ProgressUpdate(BaseModel):
    completed: Optional[bool] = None
    score: Optional[float] = None
    time_spent: Optional[int] = None


class ProgressResponse(BaseModel):
    id: int
    user_id: int
    subject: str
    topic_id: str
    completed: bool
    score: float
    time_spent: int
    last_accessed: datetime

    class Config:
        from_attributes = True


class ProgressListResponse(BaseModel):
    success: bool = True
    data: list[ProgressResponse]
    error: Optional[str] = None