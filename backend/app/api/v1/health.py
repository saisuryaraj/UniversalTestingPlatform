"""Health and readiness endpoints."""

from fastapi import APIRouter

from app import __version__
from app.schemas.common import HealthResponse

router = APIRouter()


@router.get("/health", response_model=HealthResponse)
async def health() -> HealthResponse:
    return HealthResponse(status="ok", service="utp-api", version=__version__)