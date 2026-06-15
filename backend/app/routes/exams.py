from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List
from app.core.database import get_db
from app.models.database_models import Exam
from app.models.schemas import ExamCreate, ExamUpdate, ExamResponse

router = APIRouter(prefix="/exams", tags=["Exams"])

@router.get("", response_model=List[ExamResponse])
def get_exams(db: Session = Depends(get_db)):
    """
    Get all exams and quizzes for the active student.
    """
    return db.query(Exam).filter(Exam.user_id == 1).order_by(Exam.date.asc()).all()

@router.post("", response_model=ExamResponse, status_code=status.HTTP_201_CREATED)
def create_exam(exam: ExamCreate, db: Session = Depends(get_db)):
    """
    Add a new exam, quiz, viva or lab assessment.
    """
    db_exam = Exam(
        user_id=1,  # Default User ID
        title=exam.title,
        type=exam.type,
        date=exam.date,
        location=exam.location
    )
    db.add(db_exam)
    db.commit()
    db.refresh(db_exam)
    return db_exam

@router.put("/{exam_id}", response_model=ExamResponse)
def update_exam(exam_id: int, exam: ExamUpdate, db: Session = Depends(get_db)):
    """
    Update dates, location, titles, or exam formats.
    """
    db_exam = db.query(Exam).filter(Exam.id == exam_id, Exam.user_id == 1).first()
    if not db_exam:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Exam with ID {exam_id} not found"
        )
    
    update_data = exam.model_dump(exclude_unset=True)
    for key, value in update_data.items():
        setattr(db_exam, key, value)
        
    db.commit()
    db.refresh(db_exam)
    return db_exam

@router.delete("/{exam_id}", status_code=status.HTTP_200_OK)
def delete_exam(exam_id: int, db: Session = Depends(get_db)):
    """
    Delete an exam listing.
    """
    db_exam = db.query(Exam).filter(Exam.id == exam_id, Exam.user_id == 1).first()
    if not db_exam:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Exam with ID {exam_id} not found"
        )
    db.delete(db_exam)
    db.commit()
    return {"message": f"Exam with ID {exam_id} has been successfully deleted"}
