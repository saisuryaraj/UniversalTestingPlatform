"""Browser automation adapters."""

from app.adapters.browser.base import BrowserAdapter, BrowserSession, LaunchOptions
from app.adapters.browser.factory import get_browser_adapter
from app.adapters.browser.playwright_adapter import PlaywrightAdapter

__all__ = [
    "BrowserAdapter",
    "BrowserSession",
    "LaunchOptions",
    "PlaywrightAdapter",
    "get_browser_adapter",
]