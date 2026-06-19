import os
from datetime import datetime, timedelta
from sqlalchemy import create_engine
from sqlalchemy.orm import declarative_base, sessionmaker
from app.core.config import settings

# 1. DATABASE CONNECTION URL CONFIGURATION
# If DATABASE_URL is set in config (via .env or env variable, e.g. Supabase), we use it. 
# Otherwise, we fallback to a local SQLite database file named 'poko.db'
DATABASE_URL = settings.database_url or os.getenv("DATABASE_URL")

if not DATABASE_URL:
    # Get backend project root path to keep poko.db in backend root
    base_dir = os.path.dirname(os.path.dirname(os.path.dirname(__file__)))
    db_path = os.path.join(base_dir, "poko.db")
    DATABASE_URL = f"sqlite:///{db_path}"

# Setup engine configuration parameters based on DB driver type
if DATABASE_URL.startswith("sqlite"):
    engine = create_engine(
        DATABASE_URL,
        connect_args={"check_same_thread": False}  # Required for SQLite multithreading
    )
else:
    engine = create_engine(DATABASE_URL)

SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
Base = declarative_base()

# FastAPI dependency injecter for DB sessions
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

# 2. SCHEMA CREATION & SEEDING SCRIPT
def init_db():
    # Auto-create SQLite schema tables if they don't exist
    Base.metadata.create_all(bind=engine)
    
    # Run seeder scripts to populate initial demo records
    db = SessionLocal()
    try:
        from app.models.database_models import User, Course, Task, Goal, Exam, Chat, Message
        
        # Check if default user exists, if not seed the database
        if db.query(User).count() == 0:
            print("Database is empty. Seeding default user and demo records...")
            
            # Seed default student user
            default_user = User(
                id=1,
                name="Aryan Verma",
                email="aryan.verma@example.com",
                branch="Computer Science Engineering",
                semester="3rd Semester",
                dob=datetime.strptime("2004-05-15", "%Y-%m-%d").date()
            )
            db.add(default_user)
            db.commit()

            # Seed Courses
            courses = [
                Course(user_id=1, course_name="Data Structures & Algorithms", course_code="CS301", progress=75),
                Course(user_id=1, course_name="Database Management Systems", course_code="CS302", progress=60),
                Course(user_id=1, course_name="Operating Systems", course_code="CS303", progress=40),
                Course(user_id=1, course_name="Computer Networks", course_code="CS304", progress=30),
                Course(user_id=1, course_name="Discrete Mathematics", course_code="MA201", progress=80)
            ]
            db.add_all(courses)
            
            # Seed Goals
            goals = [
                Goal(
                    user_id=1,
                    title="Total Study Hours Target",
                    target_value=200,
                    current_value=128,
                    status="in_progress",
                    deadline=datetime.now() + timedelta(days=30)
                )
            ]
            db.add_all(goals)

            # Seed Tasks (today reference)
            today = datetime.now()
            tasks = [
                Task(
                    user_id=1,
                    title="DBMS – Normalization (Chapter 3)",
                    description="Study 1NF, 2NF, 3NF and BCNF dependencies",
                    priority="high",
                    status="completed",
                    due_date=today,
                    category="study"
                ),
                Task(
                    user_id=1,
                    title="Solve OS Process Synchronization Problems",
                    description="Practice Semaphores and Producer-Consumer bounds",
                    priority="medium",
                    status="completed",
                    due_date=today,
                    category="study"
                ),
                Task(
                    user_id=1,
                    title="Review DSA Arrays Notes",
                    description="Go over search/insert complexities in dynamic arrays",
                    priority="high",
                    status="pending",
                    due_date=today,
                    category="study"
                ),
                Task(
                    user_id=1,
                    title="C++ STL vectors vs lists (Practice)",
                    description="Implement vector operations vs linked lists side-by-side",
                    priority="medium",
                    status="pending",
                    due_date=today,
                    category="study"
                ),
                Task(
                    user_id=1,
                    title="Revise Discrete Mathematics Formulas",
                    description="Write down Permutation and Combinatorics rules",
                    priority="medium",
                    status="pending",
                    due_date=today,
                    category="study"
                )
            ]
            db.add_all(tasks)

            # Seed Exams
            exams = [
                Exam(
                    user_id=1,
                    title="DBMS Lab Exam",
                    type="lab",
                    date=today + timedelta(days=1),
                    location="Lab Room 302"
                ),
                Exam(
                    user_id=1,
                    title="Data Structures and Algorithms",
                    type="theory",
                    date=today + timedelta(days=2),
                    location="Exam Hall A"
                ),
                Exam(
                    user_id=1,
                    title="Operating Systems Viva",
                    type="viva",
                    date=today + timedelta(days=5),
                    location="Prof Cabin CS-12"
                )
            ]
            db.add_all(exams)
            db.commit()

            # Seed default chat and message history
            default_chat = Chat(
                user_id=1,
                title="Dynamic Programming Explanation"
            )
            db.add(default_chat)
            db.commit()
            db.refresh(default_chat)

            chat_messages = [
                Message(chat_id=default_chat.id, sender="user", text="Explain Dynamic Programming"),
                Message(chat_id=default_chat.id, sender="ai", text="Dynamic Programming is an optimization technique used to solve complex problems by breaking them down into simpler subproblems...")
            ]
            db.add_all(chat_messages)
            
            db.commit()
            print("Database seeding completed successfully.")
    except Exception as e:
        db.rollback()
        print(f"Error seeding database: {str(e)}")
    finally:
        db.close()
