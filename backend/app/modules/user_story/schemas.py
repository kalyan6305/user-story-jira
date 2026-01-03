from typing import Optional
from datetime import datetime
from pydantic import BaseModel, Field

from enum import Enum

class StoryStatus(str, Enum):
    backlog = "backlog"
    open = "open"
    in_progress = "in_progress"
    test_or_review = "test_or_review"
    complete = "complete"

# -------- CREATE (POST) --------
class UserStoryCreate(BaseModel):
    project_id: int = Field(..., example=1)
    release_number: str = Field(..., example="R1.0")
    sprint_number: str = Field(..., example="Sprint-3")
    assignee: str = Field(..., example="Sanji")
    reviewer: str = Field(..., example="TeamLead")
    title: str = Field(..., example="Login API")
    description: str = Field(..., example="Implement login API")
    status: StoryStatus = Field(..., example="in_progress")
    due_date: Optional[datetime] = None


# -------- UPDATE (PUT / PATCH) --------
class UserStoryUpdate(BaseModel):
    title: Optional[str] = None
    description: Optional[str] = None
    sprint_number: Optional[str] = None
    status: Optional[StoryStatus] = None
    assignee: Optional[str] = None
    reviewer: Optional[str] = None
    release_number: Optional[str] = None
    due_date: Optional[datetime] = None


class UserStoryResponse(BaseModel):
    id: int
    project_id: int
    project_name: str
    release_number: str
    sprint_number: str
    story_code: str
    assignee: str
    reviewer: str
    title: str
    description: str
    status: str
    due_date: Optional[datetime]
    support_doc: Optional[str]

    class Config:
        orm_mode = True

class UserStoryHistoryResponse(BaseModel):
    id: int
    story_id: int
    action: str
    details: str | None
    timestamp: datetime
    
    # Include snapshot of story code/title for context if needed
    story_code: Optional[str] = None
    story_title: Optional[str] = None

    class Config:
        orm_mode = True
