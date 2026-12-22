"""ORM models for UTP core entities."""

from app.models.application import Application, Environment
from app.models.browser import BrowserProfile
from app.models.execution import ExecutionResult, ExecutionRun
from app.models.project import Project
from app.models.scan import DiscoveredPage, ScanningSession, UIElement
from app.models.test_case import TestCase, TestStep, TestSuite, TestSuiteCase
from app.models.user import Role, User, UserRole

__all__ = [
    "User",
    "Role",
    "UserRole",
    "Project",
    "Application",
    "Environment",
    "BrowserProfile",
    "ScanningSession",
    "DiscoveredPage",
    "UIElement",
    "TestCase",
    "TestStep",
    "TestSuite",
    "TestSuiteCase",
    "ExecutionRun",
    "ExecutionResult",
]