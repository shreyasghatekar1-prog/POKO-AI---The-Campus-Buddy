from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List
from app.core.database import get_db
from app.models.database_models import Course
from app.models.schemas import CourseCreate, CourseUpdate, CourseResponse

router = APIRouter(prefix="/courses", tags=["Courses"])

@router.get("", response_model=List[CourseResponse])
def get_courses(db: Session = Depends(get_db)):
    """
    Get all courses for the active student.
    """
    return db.query(Course).filter(Course.user_id == 1).all()

@router.post("", response_model=CourseResponse, status_code=status.HTTP_201_CREATED)
def create_course(course: CourseCreate, db: Session = Depends(get_db)):
    """
    Add a new course curriculum.
    """
    db_course = Course(
        user_id=1,  # Default User ID
        course_name=course.course_name,
        course_code=course.course_code,
        progress=course.progress
    )
    db.add(db_course)
    db.commit()
    db.refresh(db_course)
    return db_course

@router.put("/{course_id}", response_model=CourseResponse)
def update_course(course_id: int, course: CourseUpdate, db: Session = Depends(get_db)):
    """
    Update course details or progress percentage.
    """
    db_course = db.query(Course).filter(Course.id == course_id, Course.user_id == 1).first()
    if not db_course:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Course with ID {course_id} not found"
        )
    
    # Update fields if provided
    update_data = course.model_dump(exclude_unset=True)
    for key, value in update_data.items():
        setattr(db_course, key, value)
        
    db.commit()
    db.refresh(db_course)
    return db_course

@router.delete("/{course_id}", status_code=status.HTTP_200_OK)
def delete_course(course_id: int, db: Session = Depends(get_db)):
    """
    Delete a course.
    """
    db_course = db.query(Course).filter(Course.id == course_id, Course.user_id == 1).first()
    if not db_course:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Course with ID {course_id} not found"
        )
    db.delete(db_course)
    db.commit()
    return {"message": f"Course with ID {course_id} has been successfully deleted"}
