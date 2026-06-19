from datetime import datetime, date, time
from sqlalchemy.orm import Session
from app.core.database import SessionLocal
from app.models.database_models import Task, Exam, Course, Goal

# Helper function to get database session inside tool calls
def get_db_session():
    return SessionLocal()

def get_today_tasks() -> str:
    """
    Retrieves the list of student tasks scheduled or due today.
    Use this when the user asks about their schedule, what tasks they need to do today, or their daily plan.
    """
    db: Session = get_db_session()
    try:
        today_start = datetime.combine(date.today(), time.min)
        today_end = datetime.combine(date.today(), time.max)
        
        # Query tasks due today for user_id = 1 (default user)
        tasks = db.query(Task).filter(
            Task.user_id == 1,
            Task.due_date >= today_start,
            Task.due_date <= today_end
        ).all()
        
        if not tasks:
            return "You have no tasks scheduled for today."
            
        result = ["Here are your tasks for today:"]
        for idx, task in enumerate(tasks, 1):
            status_icon = "✓" if task.status == "completed" else "☐"
            result.append(f"{idx}. {status_icon} [{task.priority.upper()}] {task.title} - Status: {task.status}")
        return "\n".join(result)
    except Exception as e:
        return f"Error retrieving today's tasks: {str(e)}"
    finally:
        db.close()

def get_upcoming_exams() -> str:
    """
    Retrieves the list of upcoming exams, quizzes, vivas, and assessments.
    Use this when the user asks about exams, upcoming vivas, lab tests, or quizzes.
    """
    db: Session = get_db_session()
    try:
        now = datetime.now()
        # Query future exams for user_id = 1 (default user), sorted by date ascending
        exams = db.query(Exam).filter(
            Exam.user_id == 1,
            Exam.date >= now
        ).order_by(Exam.date.asc()).all()
        
        if not exams:
            return "You have no upcoming exams scheduled."
            
        result = ["Here are your upcoming exams and assessments:"]
        for idx, exam in enumerate(exams, 1):
            formatted_date = exam.date.strftime("%B %d, %Y at %I:%M %p")
            location_str = f" in {exam.location}" if exam.location else ""
            result.append(f"{idx}. {exam.title} ({exam.type.capitalize()} Exam) - {formatted_date}{location_str}")
        return "\n".join(result)
    except Exception as e:
        return f"Error retrieving upcoming exams: {str(e)}"
    finally:
        db.close()

def get_course_progress(course_name: str = "") -> str:
    """
    Retrieves progress details (percent completion) for a specific course or all enrolled courses.
    Use this when the user asks how they are doing in a subject, their course progress, or how they stand in DBMS/DSA.
    
    Args:
        course_name: The name or substring of the course (e.g. 'DBMS', 'DSA'). Optional.
    """
    db: Session = get_db_session()
    try:
        query = db.query(Course).filter(Course.user_id == 1)
        
        # If specific course name search is requested
        if course_name and course_name.strip():
            # Substring match (case-insensitive)
            search_str = f"%{course_name.strip()}%"
            courses = query.filter(Course.course_name.ilike(search_str) | Course.course_code.ilike(search_str)).all()
            if not courses:
                return f"Could not find any course matching '{course_name}'."
        else:
            courses = query.all()
            
        if not courses:
            return "You are not currently enrolled in any courses."
            
        result = ["Here is your course progress:"]
        for idx, course in enumerate(courses, 1):
            code_str = f" [{course.course_code}]" if course.course_code else ""
            result.append(f"{idx}. {course.course_name}{code_str} - Progress: {course.progress}%")
        return "\n".join(result)
    except Exception as e:
        return f"Error retrieving course progress: {str(e)}"
    finally:
        db.close()

def get_goals() -> str:
    """
    Retrieves the list of active goals and their target progress.
    Use this when the user asks about goals, targets, or study targets.
    """
    db: Session = get_db_session()
    try:
        goals = db.query(Goal).filter(Goal.user_id == 1).all()
        
        if not goals:
            return "You have no active study goals configured."
            
        result = ["Here are your active study goals:"]
        for idx, goal in enumerate(goals, 1):
            percent = int((goal.current_value / goal.target_value) * 100) if goal.target_value > 0 else 0
            result.append(f"{idx}. {goal.title}: {goal.current_value} / {goal.target_value} ({percent}% completed)")
        return "\n".join(result)
    except Exception as e:
        return f"Error retrieving goals: {str(e)}"
    finally:
        db.close()


def get_pending_tasks() -> str:
    """
    Retrieves the list of all pending tasks.
    Use this when the user asks what tasks are pending, or what is left to do.
    """
    db: Session = get_db_session()
    try:
        tasks = db.query(Task).filter(
            Task.user_id == 1,
            Task.status == "pending"
        ).order_by(Task.due_date.asc().nullslast()).all()
        
        if not tasks:
            return "You have no pending tasks."
            
        result = ["Here are your pending tasks:"]
        for idx, task in enumerate(tasks, 1):
            due_str = f" (Due: {task.due_date.strftime('%Y-%m-%d %I:%M %p')})" if task.due_date else ""
            result.append(f"{idx}. [{task.priority.upper()}] {task.title}{due_str}")
        return "\n".join(result)
    except Exception as e:
        return f"Error retrieving pending tasks: {str(e)}"
    finally:
        db.close()


def get_high_priority_tasks() -> str:
    """
    Retrieves the list of high priority tasks.
    Use this when the user asks what their highest priority task is, or about high priority items.
    """
    db: Session = get_db_session()
    try:
        tasks = db.query(Task).filter(
            Task.user_id == 1,
            Task.priority == "high",
            Task.status == "pending"
        ).order_by(Task.due_date.asc().nullslast()).all()
        
        if not tasks:
            # Fallback to any high priority tasks if none pending
            tasks = db.query(Task).filter(
                Task.user_id == 1,
                Task.priority == "high"
            ).order_by(Task.due_date.asc().nullslast()).all()
            
        if not tasks:
            return "You have no high priority tasks."
            
        result = ["Here are your high priority tasks:"]
        for idx, task in enumerate(tasks, 1):
            status_icon = "✓" if task.status == "completed" else "☐"
            result.append(f"{idx}. {status_icon} {task.title} (Status: {task.status})")
        return "\n".join(result)
    except Exception as e:
        return f"Error retrieving high priority tasks: {str(e)}"
    finally:
        db.close()
