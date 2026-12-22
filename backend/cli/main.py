"""UTP CLI entrypoint (FR-139, FR-146 to FR-149 foundation)."""

from __future__ import annotations

import asyncio
from typing import Optional

import httpx
import typer
from rich.console import Console
from rich.table import Table

from app import __version__
from app.core.config import get_settings
from app.core.logging import configure_logging

app = typer.Typer(
    name="utp",
    help="Universal Testing Platform CLI",
    no_args_is_help=True,
)
console = Console()


@app.callback()
def main_callback() -> None:
    configure_logging()


@app.command("version")
def version() -> None:
    """Show CLI / platform version."""
    console.print(f"UTP {__version__}")


@app.command("health")
def health(base_url: str = typer.Option("http://127.0.0.1:8000", help="API base URL")) -> None:
    """Check API health endpoint."""
    settings = get_settings()
    url = f"{base_url.rstrip('/')}{settings.api_prefix}/health"
    try:
        response = httpx.get(url, timeout=10.0)
        response.raise_for_status()
        console.print(response.json())
    except Exception as exc:
        console.print(f"[red]Health check failed:[/red] {exc}")
        raise typer.Exit(code=1) from exc


@app.command("projects")
def list_projects(
    base_url: str = typer.Option("http://127.0.0.1:8000", help="API base URL"),
) -> None:
    """List projects from the API."""
    settings = get_settings()
    url = f"{base_url.rstrip('/')}{settings.api_prefix}/projects"
    try:
        response = httpx.get(url, timeout=15.0)
        response.raise_for_status()
        projects = response.json()
    except Exception as exc:
        console.print(f"[red]Failed to list projects:[/red] {exc}")
        raise typer.Exit(code=1) from exc

    table = Table(title="Projects")
    table.add_column("ID")
    table.add_column("Name")
    table.add_column("Status")
    for project in projects:
        table.add_row(str(project.get("id")), project.get("name", ""), project.get("status", ""))
    console.print(table)


@app.command("create-project")
def create_project(
    name: str = typer.Argument(..., help="Project name"),
    description: Optional[str] = typer.Option(None, "--description", "-d"),
    base_url: str = typer.Option("http://127.0.0.1:8000", help="API base URL"),
) -> None:
    """Create a project via the API."""
    settings = get_settings()
    url = f"{base_url.rstrip('/')}{settings.api_prefix}/projects"
    payload = {"name": name, "description": description}
    try:
        response = httpx.post(url, json=payload, timeout=15.0)
        response.raise_for_status()
        console.print(response.json())
    except Exception as exc:
        console.print(f"[red]Failed to create project:[/red] {exc}")
        raise typer.Exit(code=1) from exc


@app.command("smoke-browser")
def smoke_browser(
    url: str = typer.Argument("https://example.com", help="URL to open"),
) -> None:
    """Launch Playwright, navigate to a URL, and capture a smoke screenshot."""

    async def _run() -> dict:
        from app.services.browser_service import smoke_navigate

        return await smoke_navigate(url)

    try:
        result = asyncio.run(_run())
        console.print(result)
    except Exception as exc:
        console.print(f"[red]Browser smoke failed:[/red] {exc}")
        raise typer.Exit(code=1) from exc


if __name__ == "__main__":
    app()
