from pydantic import BaseModel, Field, field_validator

class ChatRequest(BaseModel):
    message: str = Field(
        ...,
        description="The message prompt to send to Poko AI. Cannot be empty or whitespace.",
        examples=["Explain recursion with a simple example"]
    )

    @field_validator("message")
    @classmethod
    def validate_message_not_empty(cls, v: str) -> str:
        if not v or not v.strip():
            raise ValueError("Message cannot be empty or only whitespace")
        return v.strip()

class ChatResponse(BaseModel):
    response: str = Field(
        ...,
        description="The AI generated response text from Poko AI.",
        examples=["Recursion is a method of solving problems where the solution depends on solutions to smaller instances of the same problem."]
    )

class ApiKeyUpdate(BaseModel):
    api_key: str = Field(
        ...,
        description="The new Google Gemini API Key to configure on the backend.",
        examples=["AIzaSyYourNewActualGeminiKey"]
    )

