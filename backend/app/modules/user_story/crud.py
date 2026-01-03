from sqlalchemy.orm import Session
from app.modules.user_story import models, schemas
from app.modules.project import models as project_models

def create_user_story(
    db: Session,
    story: schemas.UserStoryCreate,
    support_doc_path: str | None,
):
    # ATOMIC GENERATION
    # 0. Check for duplicate title in project
    if db.query(models.UserStory).filter(
        models.UserStory.project_id == story.project_id,
        models.UserStory.title == story.title
    ).first():
        raise ValueError("A story with this title already exists in the selected project")

    # 1. Lock the project row to ensure sequential increment
    project = db.query(project_models.Project).filter(
        project_models.Project.id == story.project_id
    ).with_for_update().first()

    if not project:
        raise ValueError("Project not found")

    # 2. Generate story code
    current_inc = project.increment_number
    story_code = f"{project.project_prefix}-{current_inc:04d}"

    # 3. Create User Story
    db_story = models.UserStory(
        project_id=story.project_id,
        release_number=story.release_number,
        sprint_number=story.sprint_number,
        story_code=story_code,
        assignee=story.assignee,
        reviewer=story.reviewer,
        title=story.title,
        description=story.description,
        status=story.status,
        due_date=story.due_date,
        support_doc_path=support_doc_path,
    )

    db.add(db_story)
    
    # 4. Increment Project counter
    project.increment_number += 1
    
    db.commit()
    db.refresh(db_story)
    
    # 5. Log History (CREATED)
    create_history_log(db, db_story.id, "CREATED", f"User story created with status '{db_story.status}'")

    return db_story


def get_all_user_stories(db: Session):
    return db.query(models.UserStory).all()


def get_user_story_by_id(db: Session, story_id: int):
    return db.query(models.UserStory).filter(models.UserStory.id == story_id).first()


def update_user_story_by_id(db: Session, id: int, story):
    db_story = db.query(models.UserStory).filter(models.UserStory.id == id).first()
    if not db_story:
        return None

    if story.title:
        existing_story = db.query(models.UserStory).filter(
            models.UserStory.project_id == db_story.project_id,
            models.UserStory.title == story.title,
            models.UserStory.id != id  # Exclude self
        ).first()
        if existing_story:
            raise ValueError("A story with this title already exists in the selected project")

    changes = []
    for key, value in story.dict(exclude_unset=True).items():
        old_val = getattr(db_story, key)
        if old_val != value:
            changes.append(f"{key}: '{old_val}' -> '{value}'")
            setattr(db_story, key, value)

    db.commit()
    db.refresh(db_story)
    
    # Log History (UPDATED)
    if changes:
        details = ", ".join(changes)
        create_history_log(db, id, "UPDATED", details)

    return db_story


def delete_user_story_by_id(db: Session, story_id: int):
    db_story = (
        db.query(models.UserStory).filter(models.UserStory.id == story_id).first()
    )

    if not db_story:
        return None

    # Log deletion before actual delete? Or just delete.
    # If we delete the row, the foreign key in history might fail unless cascade is set.
    # For now, let's assuming strict deletion.
    
    db.delete(db_story)
    db.commit()
    return db_story


# -------- HISTORY --------

def create_history_log(db: Session, story_id: int, action: str, details: str = None):
    history = models.UserStoryHistory(
        story_id=story_id,
        action=action,
        details=details
    )
    db.add(history)
    db.commit()
    db.refresh(history)
    return history

def get_recent_history(db: Session, limit: int = 50):
    return db.query(models.UserStoryHistory)\
             .order_by(models.UserStoryHistory.timestamp.desc())\
             .limit(limit)\
             .all()
