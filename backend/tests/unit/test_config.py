"""Configuration unit tests."""

from app.core.config import Settings


def test_cors_origins_parse_from_comma_string() -> None:
    settings = Settings(cors_origins="http://a.local, http://b.local")
    assert settings.cors_origins == ["http://a.local", "http://b.local"]


def test_is_development_flag() -> None:
    assert Settings(env="development").is_development is True
    assert Settings(env="production").is_development is False