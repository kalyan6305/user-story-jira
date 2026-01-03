from fastapi import FastAPI, Depends, Form, UploadFile, File, HTTPException, Request
from fastapi.responses import JSONResponse
from fastapi.exceptions import RequestValidationError
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
import os
import shutil

from app.database import engine, get_db
from app.modules.project import models as project_models, crud as project_crud, schemas as project_schemas
from app.modules.user_story import models as story_models, crud as story_crud, schemas as story_schemas
from app.modules.auth import models as auth_models, router as auth_router

# -------------------- APP INIT --------------------

app = FastAPI(
    title="Jira Clone API",
    version="1.0",
    description="Backend API for Jira-like Project & User Story Management",
)

app.include_router(auth_router.router)

# -------------------- CORS (FIXED) --------------------
# IMPORTANT: allows Vite (5173), React, etc.

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# -------------------- DB INIT --------------------

project_models.Base.metadata.create_all(bind=engine)
story_models.Base.metadata.create_all(bind=engine)
auth_models.Base.metadata.create_all(bind=engine)

# -------------------- GLOBAL ERROR HANDLERS --------------------

@app.exception_handler(RequestValidationError)
async def validation_exception_handler(request: Request, exc: RequestValidationError):
    return JSONResponse(
        status_code=422,
        content={"detail": exc.errors()},
    )

@app.exception_handler(ValueError)
async def value_error_handler(request: Request, exc: ValueError):
    return JSONResponse(
        status_code=400,
        content={"detail": str(exc)},
    )

# -------------------- ROOT --------------------

@app.get("/")
def root():
    return {"message": "Jira Clone API is running"}

# ==================================================
#                  PROJECT APIs
# ==================================================

@app.post("/project", response_model=project_schemas.ProjectResponse)
def create_project(
    project_name: str = Form(...),
    project_prefix: str = Form(...),
    db: Session = Depends(get_db)
):
    project_data = project_schemas.ProjectCreate(
        project_name=project_name,
        project_prefix=project_prefix
    )
    return project_crud.create_project(db, project_data)


@app.get("/project", response_model=list[project_schemas.ProjectResponse])
def get_projects(db: Session = Depends(get_db)):
    return project_crud.get_all_projects(db)

# ==================================================
#                USER STORY APIs
# ==================================================

UPLOAD_DIR = "uploads/user_stories"
os.makedirs(UPLOAD_DIR, exist_ok=True)


@app.post("/user-story", response_model=story_schemas.UserStoryResponse)
def create_user_story(
    project_id: int = Form(...),
    release_number: str = Form(...),
    sprint_number: str = Form(...),
    assignee: str = Form(...),
    reviewer: str = Form(...),
    title: str = Form(...),
    description: str = Form(...),
    status: story_schemas.StoryStatus = Form(...),
    due_date: str | None = Form(None), # Accepts ISO string or YYYY-MM-DD
    support_doc: UploadFile | None = File(None),
    db: Session = Depends(get_db),
):
    story_data = story_schemas.UserStoryCreate(
        project_id=project_id,
        release_number=release_number,
        sprint_number=sprint_number,
        assignee=assignee,
        reviewer=reviewer,
        title=title,
        description=description,
        status=status,
        due_date=due_date,
    )

    db_story = story_crud.create_user_story(db, story_data, None)

    # Handle file upload
    if support_doc:
        story_folder = os.path.join(UPLOAD_DIR, str(db_story.id))
        os.makedirs(story_folder, exist_ok=True)
        file_path = os.path.join(story_folder, support_doc.filename)

        with open(file_path, "wb") as buffer:
            shutil.copyfileobj(support_doc.file, buffer)

        db_story.support_doc_path = file_path
        db.commit()

    return {
        "id": db_story.id,
        "project_id": db_story.project_id,
        "project_name": db_story.project.project_name,
        "release_number": db_story.release_number,
        "sprint_number": db_story.sprint_number,
        "story_code": db_story.story_code,
        "assignee": db_story.assignee,
        "reviewer": db_story.reviewer,
        "title": db_story.title,
        "description": db_story.description,
        "status": db_story.status,
        "due_date": db_story.due_date,
        "support_doc": os.path.basename(db_story.support_doc_path) if db_story.support_doc_path else None,
    }


@app.get("/user-story", response_model=list[story_schemas.UserStoryResponse])
def get_all_user_stories(db: Session = Depends(get_db)):
    stories = story_crud.get_all_user_stories(db)
    return [
        {
            "id": s.id,
            "project_id": s.project_id,
            "project_name": s.project.project_name,
            "release_number": s.release_number,
            "sprint_number": s.sprint_number,
            "story_code": s.story_code,
            "assignee": s.assignee,
            "reviewer": s.reviewer,
            "title": s.title,
            "description": s.description,
            "status": s.status,
            "due_date": s.due_date,
            "support_doc": os.path.basename(s.support_doc_path) if s.support_doc_path else None,
        }
        for s in stories
    ]


@app.put("/user-story/{story_id}", response_model=story_schemas.UserStoryResponse)
def update_user_story(
    story_id: int,
    story: story_schemas.UserStoryUpdate,
    db: Session = Depends(get_db)
):
    try:
        updated_story = story_crud.update_user_story_by_id(db, story_id, story)
        if not updated_story:
            raise HTTPException(status_code=404, detail="Story not found")
        
        # Format response
        return {
            "id": updated_story.id,
            "project_id": updated_story.project_id,
            "project_name": updated_story.project.project_name,
            "release_number": updated_story.release_number,
            "sprint_number": updated_story.sprint_number,
            "story_code": updated_story.story_code,
            "assignee": updated_story.assignee,
            "reviewer": updated_story.reviewer,
            "title": updated_story.title,
            "description": updated_story.description,
            "status": updated_story.status,
            "due_date": updated_story.due_date,
            "support_doc": os.path.basename(updated_story.support_doc_path) if updated_story.support_doc_path else None,
        }
    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e))



@app.delete("/user-story/{story_id}")
def delete_user_story(story_id: int, db: Session = Depends(get_db)):
    deleted = story_crud.delete_user_story_by_id(db, story_id)
    if not deleted:
        raise HTTPException(status_code=404, detail="Story not found")

    story_folder = os.path.join(UPLOAD_DIR, str(story_id))
    if os.path.exists(story_folder):
        shutil.rmtree(story_folder)

    return {"message": "User story deleted successfully"}


@app.get("/history", response_model=list[story_schemas.UserStoryHistoryResponse])
def get_user_story_history(db: Session = Depends(get_db)):
    history = story_crud.get_recent_history(db)
    
    # Enrich history with story details if needed, but schema handles extraction if fields are present.
    # However, our UserStoryHistory defined relationship 'story'.
    # We might want to pass story_code/title manually if the schema expects it flattened and ORM doesn't map it directly without properties.
    
    # Let's map it explicitly for safety or ensure Pydantic can read from relation.
    # 'orm_mode=True' usually reads from attributes. 'story.story_code' isn't on 'UserStoryHistory' directly unless we add proxies.
    
    result = []
    for h in history:
        result.append({
            "id": h.id,
            "story_id": h.story_id,
            "action": h.action,
            "details": h.details,
            "timestamp": h.timestamp,
            "story_code": h.story.story_code if h.story else "DELETED",
            "story_title": h.story.title if h.story else "Unknown"
        })
        
    return result
