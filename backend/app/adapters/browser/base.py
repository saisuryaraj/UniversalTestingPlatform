"""Browser adapter interfaces (NFR-024, NFR-010)."""

from __future__ import annotations

from abc import ABC, abstractmethod
from dataclasses import dataclass, field
from typing import Any, Optional


@dataclass
class LaunchOptions:
    browser_engine: str = "chromium"
    headless: bool = True
    viewport_width: int = 1280
    viewport_height: int = 720
    device_name: Optional[str] = None
    is_mobile: bool = False
    user_agent: Optional[str] = None
    timeout_ms: int = 30000
    extra: dict[str, Any] = field(default_factory=dict)


class BrowserSession(ABC):
    """Active browser session with navigation and basic DOM access."""

    @abstractmethod
    async def goto(self, url: str, wait_until: str = "domcontentloaded") -> None:
        raise NotImplementedError

    @abstractmethod
    async def title(self) -> str:
        raise NotImplementedError

    @abstractmethod
    async def url(self) -> str:
        raise NotImplementedError

    @abstractmethod
    async def content(self) -> str:
        raise NotImplementedError

    @abstractmethod
    async def screenshot(self, path: str, full_page: bool = True) -> str:
        raise NotImplementedError

    @abstractmethod
    async def evaluate(self, expression: str) -> Any:
        raise NotImplementedError

    @abstractmethod
    async def close(self) -> None:
        raise NotImplementedError


class BrowserAdapter(ABC):
    """Factory-style adapter that launches browser sessions."""

    name: str

    @abstractmethod
    async def launch(self, options: LaunchOptions | None = None) -> BrowserSession:
        raise NotImplementedError

    @abstractmethod
    async def shutdown(self) -> None:
        raise NotImplementedError
