from pydantic import BaseModel, Field, field_validator
from datetime import date, datetime
from typing import Optional

# ----------------- USERS SCHEMAS -----------------
class UserBase(BaseModel):
    name: str
    email: str
    branch: Optional[str] = None
    semester: Optional[str] = None
    dob: Optional[date] = None

class UserCreate(UserBase):
    pass

class UserUpdate(BaseModel):
    name: Optional[str] = None
    email: Optional[str] = None
    branch: Optional[str] = None
    semester: Optional[str] = None
    dob: Optional[date] = None

class UserResponse(UserBase):
    id: int
    created_at: datetime

    class Config:
        from_attributes = True


# ----------------- COURSES SCHEMAS -----------------
class CourseBase(BaseModel):
    course_name: str = Field(..., min_length=1, description="Course name is required")
    course_code: Optional[str] = None
    progress: int = Field(0, ge=0, le=100, description="Progress must be between 0 and 100")

class CourseCreate(CourseBase):
    pass

class CourseUpdate(BaseModel):
    course_name: Optional[str] = None
    course_code: Optional[str] = None
    progress: Optional[int] = Field(None, ge=0, le=100)

class CourseResponse(CourseBase):
    id: int
    user_id: int
    created_at: datetime

    class Config:
        from_attributes = True


# ----------------- TASKS SCHEMAS -----------------
class TaskBase(BaseModel):
    title: str = Field(..., min_length=1, description="Title is required")
    description: Optional[str] = None
    priority: str = Field("medium", description="Priority must be low, medium, or high")
    status: str = Field("pending", description="Status must be pending or completed")
    due_date: Optional[datetime] = None
    category: Optional[str] = Field("other", description="Category must be study, personal, or other")

    @field_validator("category")
    @classmethod
    def validate_category(cls, v: str) -> str:
        v_lowered = v.lower()
        if v_lowered not in ("study", "personal", "other"):
            raise ValueError("Category must be one of: 'study', 'personal', 'other'")
        return v_lowered

    @field_validator("priority")
    @classmethod
    def validate_priority(cls, v: str) -> str:
        v_lowered = v.lower()
        if v_lowered not in ("low", "medium", "high"):
            raise ValueError("Priority must be one of: 'low', 'medium', 'high'")
        return v_lowered

    @field_validator("status")
    @classmethod
    def validate_status(cls, v: str) -> str:
        v_lowered = v.lower()
        if v_lowered not in ("pending", "completed"):
            raise ValueError("Status must be one of: 'pending', 'completed'")
        return v_lowered

class TaskCreate(TaskBase):
    pass

class TaskUpdate(BaseModel):
    title: Optional[str] = None
    description: Optional[str] = None
    priority: Optional[str] = None
    status: Optional[str] = None
    due_date: Optional[datetime] = None

    @field_validator("priority")
    @classmethod
    def validate_priority(cls, v: Optional[str]) -> Optional[str]:
        if v is not None:
            v_lowered = v.lower()
            if v_lowered not in ("low", "medium", "high"):
                raise ValueError("Priority must be one of: 'low', 'medium', 'high'")
            return v_lowered
        return v

    @field_validator("status")
    @classmethod
    def validate_status(cls, v: Optional[str]) -> Optional[str]:
        if v is not None:
            v_lowered = v.lower()
            if v_lowered not in ("pending", "completed"):
                raise ValueError("Status must be one of: 'pending', 'completed'")
            return v_lowered
        return v

class TaskResponse(TaskBase):
    id: int
    user_id: int
    created_at: datetime

    class Config:
        from_attributes = True


# ----------------- GOALS SCHEMAS -----------------
class GoalBase(BaseModel):
    title: str = Field(..., min_length=1, description="Title is required")
    target_value: int = Field(..., gt=0, description="Target value must be greater than 0")
    current_value: int = Field(0, ge=0, description="Current value must be greater than or equal to 0")
    deadline: Optional[datetime] = None
    status: str = Field("in_progress", description="Status must be in_progress or completed")

    @field_validator("status")
    @classmethod
    def validate_status(cls, v: str) -> str:
        v_lowered = v.lower()
        if v_lowered not in ("in_progress", "completed"):
            raise ValueError("Status must be one of: 'in_progress', 'completed'")
        return v_lowered

class GoalCreate(GoalBase):
    pass

class GoalUpdate(BaseModel):
    title: Optional[str] = None
    target_value: Optional[int] = Field(None, gt=0)
    current_value: Optional[int] = Field(None, ge=0)
    deadline: Optional[datetime] = None
    status: Optional[str] = None

    @field_validator("status")
    @classmethod
    def validate_status(cls, v: Optional[str]) -> Optional[str]:
        if v is not None:
            v_lowered = v.lower()
            if v_lowered not in ("in_progress", "completed"):
                raise ValueError("Status must be one of: 'in_progress', 'completed'")
            return v_lowered
        return v

class GoalResponse(GoalBase):
    id: int
    user_id: int
    created_at: datetime

    class Config:
        from_attributes = True


# ----------------- EXAMS SCHEMAS -----------------
class ExamBase(BaseModel):
    title: str = Field(..., min_length=1, description="Title is required")
    type: str = Field(..., description="Type must be theory, lab, quiz, viva, or review")
    date: datetime = Field(..., description="Date is required")
    location: Optional[str] = None

    @field_validator("type")
    @classmethod
    def validate_type(cls, v: str) -> str:
        v_lowered = v.lower()
        if v_lowered not in ("theory", "lab", "quiz", "viva", "review"):
            raise ValueError("Type must be one of: 'theory', 'lab', 'quiz', 'viva', 'review'")
        return v_lowered

class ExamCreate(ExamBase):
    pass

class ExamUpdate(BaseModel):
    title: Optional[str] = None
    type: Optional[str] = None
    date: Optional[datetime] = None
    location: Optional[str] = None

    @field_validator("type")
    @classmethod
    def validate_type(cls, v: Optional[str]) -> Optional[str]:
        if v is not None:
            v_lowered = v.lower()
            if v_lowered not in ("theory", "lab", "quiz", "viva", "review"):
                raise ValueError("Type must be one of: 'theory', 'lab', 'quiz', 'viva', 'review'")
            return v_lowered
        return v

class ExamResponse(ExamBase):
    id: int
    user_id: int
    created_at: datetime

    class Config:
        from_attributes = True


# ----------------- DASHBOARD SCHEMAS -----------------
from typing import List

class DashboardResponse(BaseModel):
    today_tasks: List[TaskResponse]
    upcoming_exams: List[ExamResponse]
    active_courses: List[CourseResponse]
    goals: List[GoalResponse]


# ----------------- CHATS & MESSAGES SCHEMAS -----------------
class MessageBase(BaseModel):
    sender: str = Field(..., description="Must be 'user' or 'ai'")
    text: str = Field(..., min_length=1, description="Message text is required")

    @field_validator("sender")
    @classmethod
    def validate_sender(cls, v: str) -> str:
        v_lowered = v.lower()
        if v_lowered not in ("user", "ai"):
            raise ValueError("Sender must be 'user' or 'ai'")
        return v_lowered

class MessageCreate(MessageBase):
    pass

class MessageResponse(MessageBase):
    id: int
    chat_id: int
    created_at: datetime

    class Config:
        from_attributes = True

class ChatBase(BaseModel):
    title: str = Field(..., min_length=1, description="Title is required")

class ChatCreate(ChatBase):
    pass

class ChatResponse(ChatBase):
    id: int
    user_id: int
    created_at: datetime
    messages: List[MessageResponse] = []

    class Config:
        from_attributes = True

