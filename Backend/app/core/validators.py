
from datetime import date, datetime
from zoneinfo import ZoneInfo

from fastapi import HTTPException, status


def get_today() -> date:
    """Get today's date using the application's India timezone."""
    return datetime.now(ZoneInfo("Asia/Kolkata")).date()


def validate_task_date(task_date: date):
    """Prevent creating tasks for past dates."""

    if task_date < get_today():
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Tasks cannot be created for past dates."
        )
