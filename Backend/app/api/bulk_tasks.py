
from uuid import UUID

from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from app.core.database import get_db
from app.core.security import get_current_user
from app.core.validators import validate_task_date

from app.model import Task

from app.schemas.bulk_task import (
    BulkTaskCreate,
    BulkTaskResponse,
)

router = APIRouter(
    prefix="/tasks",
    tags=["Bulk Tasks"]
)


@router.post(
    "/bulk",
    response_model=BulkTaskResponse,
    status_code=status.HTTP_201_CREATED,
)
def create_multiple_tasks(
    payload: BulkTaskCreate,
    db: Session = Depends(get_db),
    current_user=Depends(get_current_user),
):
    try:
        # Validate every task before inserting anything.
        for task_data in payload.tasks:
            validate_task_date(task_data.task_date)

        user_id = UUID(str(current_user.id))

        new_tasks = []

        for task_data in payload.tasks:
            task_values = task_data.model_dump()

            new_task = Task(
                **task_values,
                user_id=user_id
            )

            new_tasks.append(new_task)

        db.add_all(new_tasks)
        db.commit()

        for task in new_tasks:
            db.refresh(task)

        return {
            "message": "Tasks created successfully",
            "total_created": len(new_tasks),
            "tasks": new_tasks,
        }

    except HTTPException:
        db.rollback()
        raise

    except Exception as error:
        db.rollback()

        print("BULK TASK CREATION ERROR:", repr(error))

        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Unable to create tasks. No tasks were saved."
        )
