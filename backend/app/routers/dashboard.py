from fastapi import APIRouter, HTTPException
from pydantic import BaseModel, Field

from app.store.dashboard_store import dashboard_store

router = APIRouter(prefix="/api/dashboard", tags=["dashboard"])


class StudyOverviewUpdate(BaseModel):
    tab: str | None = Field(default=None)
    subject: str | None = Field(default=None)


class MetricLogRequest(BaseModel):
    metric: str = Field(..., description="Study Streak | Hours Studied | Topics Covered | Quizzes Taken")


class StudyHoursRequest(BaseModel):
    hours: float = Field(default=1.0, ge=0.5, le=8.0)


class QuickActionRequest(BaseModel):
    label: str


@router.get("")
def get_dashboard():
    return dashboard_store.get()


@router.post("/attendance/{class_id}/cycle")
def cycle_class_attendance(class_id: str):
    try:
        attendance = dashboard_store.cycle_class_status(class_id)
    except KeyError:
        raise HTTPException(status_code=404, detail="Class not found") from None
    return {"attendance": attendance}


@router.post("/study-streak/log")
def log_study_session():
    return {"studyStreak": dashboard_store.log_study_session()}


@router.post("/metrics/log")
def log_metric(body: MetricLogRequest):
    try:
        return dashboard_store.log_metric(body.metric)
    except KeyError:
        raise HTTPException(status_code=400, detail="Unknown metric") from None


@router.post("/tasks/{task_id}/toggle")
def toggle_task(task_id: str):
    try:
        return {"todaysPlan": dashboard_store.toggle_task(task_id)}
    except KeyError:
        raise HTTPException(status_code=404, detail="Task not found") from None


@router.post("/courses/{course_id}/advance")
def advance_course(course_id: str):
    try:
        return {"continueLearning": dashboard_store.advance_course(course_id)}
    except KeyError:
        raise HTTPException(status_code=404, detail="Course not found") from None


@router.post("/deadlines/{deadline_id}/cycle")
def cycle_deadline(deadline_id: str):
    try:
        return {"deadlines": dashboard_store.cycle_deadline(deadline_id)}
    except KeyError:
        raise HTTPException(status_code=404, detail="Deadline not found") from None


@router.post("/study-goal/add-hours")
def add_study_hours(body: StudyHoursRequest):
    return {"studyGoal": dashboard_store.add_study_hours(body.hours)}


@router.post("/notifications/clear")
def clear_notifications():
    return {"notifications": dashboard_store.clear_notifications()}


@router.patch("/study-overview")
def update_study_overview(body: StudyOverviewUpdate):
    overview = dashboard_store.set_study_overview(body.tab, body.subject)
    return {"studyOverview": overview}


@router.post("/quick-actions")
def quick_action(body: QuickActionRequest):
    return dashboard_store.run_quick_action(body.label)
