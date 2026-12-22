"""Scanning session, pages, and UI element repository models."""

from __future__ import annotations

import uuid
from typing import TYPE_CHECKING, List, Optional

from sqlalchemy import Boolean, ForeignKey, Integer, String, Text
from sqlalchemy.dialects.postgresql import JSONB, UUID
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.core.database import Base
from app.models.mixins import TimestampMixin

if TYPE_CHECKING:
    from app.models.application import Application


class ScanningSession(Base, TimestampMixin):
    __tablename__ = "scanning_sessions"

    id: Mapped[uuid.UUID] = mapped_column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    application_id: Mapped[uuid.UUID] = mapped_column(
        UUID(as_uuid=True),
        ForeignKey("applications.id", ondelete="CASCADE"),
        nullable=False,
        index=True,
    )
    status: Mapped[str] = mapped_column(String(32), default="pending", nullable=False)
    browser_engine: Mapped[str] = mapped_column(String(32), default="chromium", nullable=False)
    start_url: Mapped[str] = mapped_column(String(1024), nullable=False)
    page_count: Mapped[int] = mapped_column(Integer, default=0, nullable=False)
    element_count: Mapped[int] = mapped_column(Integer, default=0, nullable=False)
    error_message: Mapped[Optional[str]] = mapped_column(Text, nullable=True)
    metadata_json: Mapped[Optional[dict]] = mapped_column("metadata", JSONB, nullable=True)

    application: Mapped["Application"] = relationship(
        "Application", back_populates="scanning_sessions"
    )
    pages: Mapped[List["DiscoveredPage"]] = relationship(
        "DiscoveredPage",
        back_populates="scanning_session",
        cascade="all, delete-orphan",
    )


class DiscoveredPage(Base, TimestampMixin):
    __tablename__ = "discovered_pages"

    id: Mapped[uuid.UUID] = mapped_column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    scanning_session_id: Mapped[uuid.UUID] = mapped_column(
        UUID(as_uuid=True),
        ForeignKey("scanning_sessions.id", ondelete="CASCADE"),
        nullable=False,
        index=True,
    )
    url: Mapped[str] = mapped_column(String(2048), nullable=False)
    title: Mapped[Optional[str]] = mapped_column(String(512), nullable=True)
    frame_path: Mapped[Optional[str]] = mapped_column(String(1024), nullable=True)

    scanning_session: Mapped["ScanningSession"] = relationship(
        "ScanningSession", back_populates="pages"
    )
    elements: Mapped[List["UIElement"]] = relationship(
        "UIElement",
        back_populates="page",
        cascade="all, delete-orphan",
    )


class UIElement(Base, TimestampMixin):
    __tablename__ = "ui_elements"

    id: Mapped[uuid.UUID] = mapped_column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    page_id: Mapped[uuid.UUID] = mapped_column(
        UUID(as_uuid=True),
        ForeignKey("discovered_pages.id", ondelete="CASCADE"),
        nullable=False,
        index=True,
    )
    element_type: Mapped[str] = mapped_column(String(64), nullable=False, index=True)
    name: Mapped[Optional[str]] = mapped_column(String(255), nullable=True)
    tag_name: Mapped[Optional[str]] = mapped_column(String(64), nullable=True)
    role: Mapped[Optional[str]] = mapped_column(String(64), nullable=True)
    label: Mapped[Optional[str]] = mapped_column(String(512), nullable=True)
    is_visible: Mapped[bool] = mapped_column(Boolean, default=True, nullable=False)
    is_enabled: Mapped[bool] = mapped_column(Boolean, default=True, nullable=False)
    attributes: Mapped[Optional[dict]] = mapped_column(JSONB, nullable=True)
    locators: Mapped[Optional[dict]] = mapped_column(JSONB, nullable=True)
    frame_context: Mapped[Optional[str]] = mapped_column(String(1024), nullable=True)
    shadow_path: Mapped[Optional[str]] = mapped_column(String(1024), nullable=True)

    page: Mapped["DiscoveredPage"] = relationship("DiscoveredPage", back_populates="elements")