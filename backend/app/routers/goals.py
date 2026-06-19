from fastapi import APIRouter, HTTPException
from pydantic import BaseModel, Field
from typing import Optional
from app.store.dashboard_store import dashboard_store

router = APIRouter(prefix="/goals", tags=["goals"])

class GoalCreate(BaseModel):
    title: str
    target_value: int
    current_value: Optional[int] = 0
    deadline: Optional[str] = None
    status: Optional[str] = "in_progress"

class GoalUpdate(BaseModel):
    title: Optional[str] = None
    target_value: Optional[int] = None
    current_value: Optional[int] = None
    deadline: Optional[str] = None
    status: Optional[str] = None

@router.get("")
def get_goals():
    return dashboard_store.get_goals()

@router.post("")
def create_goal(body: GoalCreate):
    return dashboard_store.add_goal(body.dict())

@router.put("/{goal_id}")
def update_goal(goal_id: str, body: GoalUpdate):
    try:
        return dashboard_store.update_goal(goal_id, body.dict(exclude_unset=True))
    except KeyError:
        raise HTTPException(status_code=404, detail="Goal not found")

@router.delete("/{goal_id}")
def delete_goal(goal_id: str):
    try:
        dashboard_store.delete_goal(goal_id)
        return {"status": "success"}
    except KeyError:
        raise HTTPException(status_code=404, detail="Goal not found")
