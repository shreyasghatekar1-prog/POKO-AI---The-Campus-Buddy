from typing import Literal

from pydantic import BaseModel


class AttendanceStatusUpdate(BaseModel):
    status: Literal["present", "absent", "upcoming"]
