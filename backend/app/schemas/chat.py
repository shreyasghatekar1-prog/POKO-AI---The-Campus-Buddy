from pydantic import BaseModel, Field


class SendMessageRequest(BaseModel):
    text: str = Field(..., min_length=1, max_length=8000)


class CreateConversationRequest(BaseModel):
    title: str | None = Field(default=None, max_length=120)


class UpdateTitleRequest(BaseModel):
    title: str = Field(..., min_length=1, max_length=120)
