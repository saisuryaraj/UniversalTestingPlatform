"""High-level browser session helpers used by API/CLI/workers."""

from __future__ import annotations

from pathlib import Path

from app.adapters.browser import LaunchOptions, get_browser_adapter
from app.core.config import get_settings
from app.core.logging import get_logger

logger = get_logger(__name__)


async def smoke_navigate(url: str, screenshot_name: str = "smoke.png") -> dict:
    """Launch default browser, navigate to URL, capture screenshot, return metadata."""
    settings = get_settings()
    adapter = get_browser_adapter("playwright")
    options = LaunchOptions(
        browser_engine=settings.default_browser,
        headless=settings.headless,
        timeout_ms=settings.browser_timeout_ms,
    )
    session = await adapter.launch(options)
    try:
        await session.goto(url)
        artifact_dir = Path(settings.artifact_root) / "smoke"
        screenshot_path = await session.screenshot(str(artifact_dir / screenshot_name))
        result = {
            "url": await session.url(),
            "title": await session.title(),
            "screenshot": screenshot_path,
            "browser_engine": options.browser_engine,
        }
        logger.info("Smoke navigation complete: %s", result["url"])
        return result
    finally:
        await session.close()
        await adapter.shutdown()