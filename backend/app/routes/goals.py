from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List
from app.core.database import get_db
from app.models.database_models import Goal
from app.models.schemas import GoalCreate, GoalUpdate, GoalResponse

router = APIRouter(prefix="/goals", tags=["Goals"])

@router.get("", response_model=List[GoalResponse])
def get_goals(db: Session = Depends(get_db)):
    """
    Get all active study goals.
    """
    return db.query(Goal).filter(Goal.user_id == 1).all()

@router.post("", response_model=GoalResponse, status_code=status.HTTP_201_CREATED)
def create_goal(goal: GoalCreate, db: Session = Depends(get_db)):
    """
    Add a new learning target or metric goal.
    """
    db_goal = Goal(
        user_id=1,  # Default User ID
        title=goal.title,
        target_value=goal.target_value,
        current_value=goal.current_value,
        deadline=goal.deadline,
        status=goal.status
    )
    db.add(db_goal)
    db.commit()
    db.refresh(db_goal)
    return db_goal

@router.put("/{goal_id}", response_model=GoalResponse)
def update_goal(goal_id: int, goal: GoalUpdate, db: Session = Depends(get_db)):
    """
    Update target limits or current cumulative values for a goal.
    """
    db_goal = db.query(Goal).filter(Goal.id == goal_id, Goal.user_id == 1).first()
    if not db_goal:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Goal with ID {goal_id} not found"
        )
    
    update_data = goal.model_dump(exclude_unset=True)
    for key, value in update_data.items():
        setattr(db_goal, key, value)
        
    db.commit()
    db.refresh(db_goal)
    return db_goal

@router.delete("/{goal_id}", status_code=status.HTTP_200_OK)
def delete_goal(goal_id: int, db: Session = Depends(get_db)):
    """
    Delete a goal target.
    """
    db_goal = db.query(Goal).filter(Goal.id == goal_id, Goal.user_id == 1).first()
    if not db_goal:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Goal with ID {goal_id} not found"
        )
    db.delete(db_goal)
    db.commit()
    return {"message": f"Goal with ID {goal_id} has been successfully deleted"}
