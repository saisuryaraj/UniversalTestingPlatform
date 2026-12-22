# UTP Backend

Python FastAPI backend, CLI, browser adapters, and execution workers for the Universal Testing Platform.

## Quick start

```bash
# From repo root
cp .env.example .env
docker compose up -d
cd backend
python -m venv .venv
.\.venv\Scripts\Activate.ps1   # Windows
pip install -e ".[dev]"
alembic upgrade head
uvicorn app.main:app --reload --port 8000
```

CLI:

```bash
utp --help
```
