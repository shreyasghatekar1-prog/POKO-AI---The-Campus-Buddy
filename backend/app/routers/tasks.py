from fastapi import APIRouter, HTTPException
from pydantic import BaseModel, Field
from typing import Optional
from app.store.dashboard_store import dashboard_store

router = APIRouter(prefix="/tasks", tags=["tasks"])

class TaskCreate(BaseModel):
    title: str
    description: Optional[str] = ""
    priority: Optional[str] = "medium"
    status: Optional[str] = "pending"
    due_date: Optional[str] = None
    category: Optional[str] = "other"

class TaskUpdate(BaseModel):
    title: Optional[str] = None
    description: Optional[str] = None
    priority: Optional[str] = None
    status: Optional[str] = None
    due_date: Optional[str] = None
    category: Optional[str] = None

@router.get("")
def get_tasks():
    return dashboard_store.get_tasks()

@router.post("")
def create_task(body: TaskCreate):
    return dashboard_store.add_task(body.dict())

@router.put("/{task_id}")
def update_task(task_id: str, body: TaskUpdate):
    try:
        return dashboard_store.update_task(task_id, body.dict(exclude_unset=True))
    except KeyError:
        raise HTTPException(status_code=404, detail="Task not found")

@router.delete("/{task_id}")
def delete_task(task_id: str):
    try:
        dashboard_store.delete_task(task_id)
        return {"status": "success"}
    except KeyError:
        raise HTTPException(status_code=404, detail="Task not found")
