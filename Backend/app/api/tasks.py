
import uuid
from datetime import date

from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from sqlalchemy.exc import SQLAlchemyError

from app.core.database import get_db
from app.core.security import get_current_user

from app.model import Task

from app.schemas.task import (
    TaskCreate,
    TaskUpdate,
    TaskResponse,
)


router = APIRouter(
    prefix="/tasks",
    tags=["Tasks"]
)


# ==========================================
# HELPER: GET TASK BELONGING TO CURRENT USER
# ==========================================

def get_user_task(
    task_id: uuid.UUID,
    user_id: uuid.UUID,
    db: Session
):
    task = (
        db.query(Task)
        .filter(
            Task.id == task_id,
            Task.user_id == user_id
        )
        .first()
    )

    if task is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Task not found"
        )

    return task


# ==========================================
# 1. CREATE TASK
# ==========================================

@router.post(
    "",
    response_model=TaskResponse,
    status_code=status.HTTP_201_CREATED
)
def create_task(
    data: TaskCreate,
    current_user=Depends(get_current_user),
    db: Session = Depends(get_db)
):

    user_id = uuid.UUID(str(current_user.id))

    try:
        new_task = Task(
            user_id=user_id,
            title=data.title,
            description=data.description,
            task_date=data.task_date,
            start_time=data.start_time,
            end_time=data.end_time,
            priority=data.priority,
            category=data.category,
            status="pending"
        )

        db.add(new_task)
        db.commit()
        db.refresh(new_task)

        return new_task

    except SQLAlchemyError as error:
        db.rollback()

        print("Task creation database error:", repr(error))

        raise HTTPException(
            status_code=500,
            detail="Unable to create task"
        )


# ==========================================
# 2. GET ALL TASKS FOR CURRENT USER
# ==========================================

@router.get(
    "",
    response_model=list[TaskResponse]
)
def get_tasks(
    task_date: date | None = None,
    current_user=Depends(get_current_user),
    db: Session = Depends(get_db)
):

    user_id = uuid.UUID(str(current_user.id))

    try:
        query = (
            db.query(Task)
            .filter(Task.user_id == user_id)
        )

        # Optional calendar date filter
        if task_date is not None:
            query = query.filter(
                Task.task_date == task_date
            )

        tasks = (
            query
            .order_by(
                Task.task_date.asc(),
                Task.start_time.asc().nulls_last(),
                Task.created_at.desc()
            )
            .all()
        )

        return tasks

    except SQLAlchemyError as error:
        print("Task retrieval database error:", repr(error))

        raise HTTPException(
            status_code=500,
            detail="Unable to retrieve tasks"
        )


# ==========================================
# 3. GET ONE TASK
# ==========================================

@router.get(
    "/{task_id}",
    response_model=TaskResponse
)
def get_task(
    task_id: uuid.UUID,
    current_user=Depends(get_current_user),
    db: Session = Depends(get_db)
):

    user_id = uuid.UUID(str(current_user.id))

    return get_user_task(
        task_id=task_id,
        user_id=user_id,
        db=db
    )


# ==========================================
# 4. UPDATE TASK
# ==========================================

@router.put(
    "/{task_id}",
    response_model=TaskResponse
)
def update_task(
    task_id: uuid.UUID,
    data: TaskUpdate,
    current_user=Depends(get_current_user),
    db: Session = Depends(get_db)
):

    user_id = uuid.UUID(str(current_user.id))

    try:
        task = get_user_task(
            task_id=task_id,
            user_id=user_id,
            db=db
        )

        updates = data.model_dump(
            exclude_unset=True
        )

        if not updates:
            raise HTTPException(
                status_code=400,
                detail="No update information provided"
            )

        # Prevent null values for required database columns
        required_fields = {
            "title",
            "task_date",
            "priority",
            "status"
        }

        for field in required_fields:
            if field in updates and updates[field] is None:
                raise HTTPException(
                    status_code=422,
                    detail=f"{field} cannot be null"
                )

        for field, value in updates.items():
            setattr(task, field, value)

        db.commit()
        db.refresh(task)

        return task

    except HTTPException:
        db.rollback()
        raise

    except SQLAlchemyError as error:
        db.rollback()

        print("Task update database error:", repr(error))

        raise HTTPException(
            status_code=500,
            detail="Unable to update task"
        )


# ==========================================
# 5. DELETE TASK
# ==========================================

@router.delete("/{task_id}")
def delete_task(
    task_id: uuid.UUID,
    current_user=Depends(get_current_user),
    db: Session = Depends(get_db)
):

    user_id = uuid.UUID(str(current_user.id))

    try:
        task = get_user_task(
            task_id=task_id,
            user_id=user_id,
            db=db
        )

        db.delete(task)
        db.commit()

        return {
            "message": "Task deleted successfully",
            "task_id": str(task_id)
        }

    except HTTPException:
        db.rollback()
        raise

    except SQLAlchemyError as error:
        db.rollback()

        print("Task deletion database error:", repr(error))

        raise HTTPException(
            status_code=500,
            detail="Unable to delete task"
        )
