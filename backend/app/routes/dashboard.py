from fastapi import APIRouter, Depends, status
from sqlalchemy.orm import Session
from datetime import datetime, date, time
from typing import List, Dict, Any
from app.core.database import get_db
from app.models.database_models import Task, Exam, Course, Goal
from app.models.schemas import TaskResponse, ExamResponse, CourseResponse, GoalResponse

router = APIRouter(prefix="/dashboard", tags=["Dashboard"])

@router.get("", status_code=status.HTTP_200_OK)
def get_dashboard_summary(db: Session = Depends(get_db)) -> Dict[str, Any]:
    """
    Get aggregated dashboard information (today's tasks, upcoming exams, active courses, and study targets).
    Powers the frontend bento-grid dashboard summary widgets.
    """
    # 1. Fetch Today's Tasks
    today_start = datetime.combine(date.today(), time.min)
    today_end = datetime.combine(date.today(), time.max)
    today_tasks = db.query(Task).filter(
        Task.user_id == 1,
        Task.due_date >= today_start,
        Task.due_date <= today_end
    ).order_by(Task.due_date.asc()).all()

    # 2. Fetch Upcoming Exams (future dates)
    now = datetime.now()
    upcoming_exams = db.query(Exam).filter(
        Exam.user_id == 1,
        Exam.date >= now
    ).order_by(Exam.date.asc()).all()

    # 3. Fetch Active Courses
    active_courses = db.query(Course).filter(
        Course.user_id == 1
    ).order_by(Course.progress.desc()).all()

    # 4. Fetch Goals
    goals = db.query(Goal).filter(
        Goal.user_id == 1
    ).all()

    return {
        "today_tasks": today_tasks,
        "upcoming_exams": upcoming_exams,
        "active_courses": active_courses,
        "goals": goals
    }
