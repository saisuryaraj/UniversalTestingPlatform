"""Browser adapter factory."""

from __future__ import annotations

from app.adapters.browser.base import BrowserAdapter
from app.adapters.browser.playwright_adapter import PlaywrightAdapter


def get_browser_adapter(provider: str = "playwright") -> BrowserAdapter:
    normalized = provider.lower().strip()
    if normalized in {"playwright", "default"}:
        return PlaywrightAdapter()
    raise ValueError(f"Unknown browser adapter provider: {provider}")