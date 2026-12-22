"""Shared response schemas."""

from pydantic import BaseModel, Field


class HealthResponse(BaseModel):
    status: str = "ok"
    service: str = "utp-api"
    version: str = "0.1.0"


class MessageResponse(BaseModel):
    message: str = Field(..., examples=["Operation completed successfully"])