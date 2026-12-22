"""Browser adapter factory tests."""

import pytest

from app.adapters.browser.factory import get_browser_adapter
from app.adapters.browser.playwright_adapter import PlaywrightAdapter


def test_default_adapter_is_playwright() -> None:
    adapter = get_browser_adapter()
    assert isinstance(adapter, PlaywrightAdapter)
    assert adapter.name == "playwright"


def test_unknown_adapter_raises() -> None:
    with pytest.raises(ValueError, match="Unknown browser adapter"):
        get_browser_adapter("selenium")
