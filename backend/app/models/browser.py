"""Browser profile model (FR-087 to FR-096)."""

from __future__ import annotations

import uuid
from typing import Optional

from sqlalchemy import Boolean, Integer, String
from sqlalchemy.dialects.postgresql import JSONB, UUID
from sqlalchemy.orm import Mapped, mapped_column

from app.core.database import Base
from app.models.mixins import TimestampMixin


class BrowserProfile(Base, TimestampMixin):
    __tablename__ = "browser_profiles"

    id: Mapped[uuid.UUID] = mapped_column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    name: Mapped[str] = mapped_column(String(128), unique=True, nullable=False)
    browser_engine: Mapped[str] = mapped_column(String(32), nullable=False)  # chromium|firefox|webkit
    headless: Mapped[bool] = mapped_column(Boolean, default=True, nullable=False)
    viewport_width: Mapped[int] = mapped_column(Integer, default=1280, nullable=False)
    viewport_height: Mapped[int] = mapped_column(Integer, default=720, nullable=False)
    device_name: Mapped[Optional[str]] = mapped_column(String(128), nullable=True)
    is_mobile: Mapped[bool] = mapped_column(Boolean, default=False, nullable=False)
    user_agent: Mapped[Optional[str]] = mapped_column(String(512), nullable=True)
    launch_options: Mapped[Optional[dict]] = mapped_column(JSONB, nullable=True)
    is_default: Mapped[bool] = mapped_column(Boolean, default=False, nullable=False)