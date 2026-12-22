"""Application and environment models (FR-011 to FR-016)."""

from __future__ import annotations

import uuid
from typing import TYPE_CHECKING, List, Optional

from sqlalchemy import ForeignKey, String, Text
from sqlalchemy.dialects.postgresql import JSONB, UUID
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.core.database import Base
from app.models.mixins import TimestampMixin

if TYPE_CHECKING:
    from app.models.project import Project
    from app.models.scan import ScanningSession
    from app.models.test_case import TestCase, TestSuite


class Application(Base, TimestampMixin):
    __tablename__ = "applications"

    id: Mapped[uuid.UUID] = mapped_column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    project_id: Mapped[uuid.UUID] = mapped_column(
        UUID(as_uuid=True), ForeignKey("projects.id", ondelete="CASCADE"), nullable=False, index=True
    )
    name: Mapped[str] = mapped_column(String(255), nullable=False)
    description: Mapped[Optional[str]] = mapped_column(Text, nullable=True)
    base_url: Mapped[str] = mapped_column(String(1024), nullable=False)
    auth_config: Mapped[Optional[dict]] = mapped_column(JSONB, nullable=True)
    status: Mapped[str] = mapped_column(String(32), default="active", nullable=False)

    project: Mapped["Project"] = relationship("Project", back_populates="applications")
    environments: Mapped[List["Environment"]] = relationship(
        "Environment",
        back_populates="application",
        cascade="all, delete-orphan",
    )
    scanning_sessions: Mapped[List["ScanningSession"]] = relationship(
        "ScanningSession",
        back_populates="application",
        cascade="all, delete-orphan",
    )
    test_cases: Mapped[List["TestCase"]] = relationship(
        "TestCase",
        back_populates="application",
        cascade="all, delete-orphan",
    )
    test_suites: Mapped[List["TestSuite"]] = relationship(
        "TestSuite",
        back_populates="application",
        cascade="all, delete-orphan",
    )


class Environment(Base, TimestampMixin):
    __tablename__ = "environments"

    id: Mapped[uuid.UUID] = mapped_column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    application_id: Mapped[uuid.UUID] = mapped_column(
        UUID(as_uuid=True),
        ForeignKey("applications.id", ondelete="CASCADE"),
        nullable=False,
        index=True,
    )
    name: Mapped[str] = mapped_column(String(64), nullable=False)
    base_url: Mapped[str] = mapped_column(String(1024), nullable=False)
    variables: Mapped[Optional[dict]] = mapped_column(JSONB, nullable=True)

    application: Mapped["Application"] = relationship("Application", back_populates="environments")