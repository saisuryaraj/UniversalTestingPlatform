"""API v1 routers."""

from fastapi import APIRouter

from app.api.v1 import health, projects

api_router = APIRouter()
api_router.include_router(health.router, tags=["health"])
api_router.include_router(projects.router, prefix="/projects", tags=["projects"])