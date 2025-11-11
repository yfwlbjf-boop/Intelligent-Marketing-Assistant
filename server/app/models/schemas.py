from pydantic import BaseModel
from typing import Optional

class ChatRequest(BaseModel):
    message: str

class ChatResponse(BaseModel):
    content: str
    model: Optional[str] = None

class ErrorResponse(BaseModel):
    error: str
    detail: Optional[str] = None
