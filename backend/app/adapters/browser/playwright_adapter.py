"""Playwright-backed browser adapter (primary automation engine)."""

from __future__ import annotations

from pathlib import Path
from typing import Any, Optional

from app.adapters.browser.base import BrowserAdapter, BrowserSession, LaunchOptions
from app.core.config import get_settings
from app.core.logging import get_logger

logger = get_logger(__name__)


class PlaywrightSession(BrowserSession):
    def __init__(self, playwright: Any, browser: Any, context: Any, page: Any) -> None:
        self._playwright = playwright
        self._browser = browser
        self._context = context
        self._page = page

    async def goto(self, url: str, wait_until: str = "domcontentloaded") -> None:
        await self._page.goto(url, wait_until=wait_until)

    async def title(self) -> str:
        return await self._page.title()

    async def url(self) -> str:
        return self._page.url

    async def content(self) -> str:
        return await self._page.content()

    async def screenshot(self, path: str, full_page: bool = True) -> str:
        target = Path(path)
        target.parent.mkdir(parents=True, exist_ok=True)
        await self._page.screenshot(path=str(target), full_page=full_page)
        return str(target)

    async def evaluate(self, expression: str) -> Any:
        return await self._page.evaluate(expression)

    async def close(self) -> None:
        await self._context.close()
        await self._browser.close()
        await self._playwright.stop()


class PlaywrightAdapter(BrowserAdapter):
    name = "playwright"

    def __init__(self) -> None:
        self._settings = get_settings()

    async def launch(self, options: LaunchOptions | None = None) -> BrowserSession:
        opts = options or LaunchOptions(
            browser_engine=self._settings.default_browser,
            headless=self._settings.headless,
            timeout_ms=self._settings.browser_timeout_ms,
        )

        try:
            from playwright.async_api import async_playwright
        except ImportError as exc:  # pragma: no cover
            raise RuntimeError(
                "Playwright is not installed. Run: pip install playwright && playwright install"
            ) from exc

        playwright = await async_playwright().start()
        browser_type = getattr(playwright, opts.browser_engine, None)
        if browser_type is None:
            await playwright.stop()
            raise ValueError(f"Unsupported browser engine: {opts.browser_engine}")

        browser = await browser_type.launch(headless=opts.headless)
        context_kwargs: dict[str, Any] = {
            "viewport": {"width": opts.viewport_width, "height": opts.viewport_height},
        }
        if opts.user_agent:
            context_kwargs["user_agent"] = opts.user_agent
        if opts.is_mobile:
            context_kwargs["is_mobile"] = True
            context_kwargs["has_touch"] = True

        if opts.device_name:
            device = playwright.devices.get(opts.device_name)
            if device:
                context_kwargs.update(device)

        context = await browser.new_context(**context_kwargs)
        context.set_default_timeout(opts.timeout_ms)
        page = await context.new_page()

        logger.info(
            "Launched Playwright session engine=%s headless=%s",
            opts.browser_engine,
            opts.headless,
        )
        return PlaywrightSession(playwright, browser, context, page)

    async def shutdown(self) -> None:
        # Sessions own their Playwright lifecycle; nothing global to tear down yet.
        return None


# Keep optional import soft for environments without browsers installed yet.
_playwright_available: Optional[bool] = None


def is_playwright_available() -> bool:
    global _playwright_available
    if _playwright_available is None:
        try:
            import playwright  # noqa: F401

            _playwright_available = True
        except ImportError:
            _playwright_available = False
    return _playwright_available