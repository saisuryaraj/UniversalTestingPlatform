# Universal Testing Platform (UTP)

Automation practice lab (frontend) plus platform scaffold (backend/CLI) for UI discovery, test management, execution, and reporting.

The Vite app is a clean-room replica of a public Selenium/Playwright practice hub: topic directory, hash-routed labs, and interactive fixtures. Open the frontend and use routes like `#login`, `#forms`, `#store`.

## Public site

The practice lab is free and open to everyone:

**https://saisuryaraj.github.io/UniversalTestingPlatform/**

No login is required. Source is public at https://github.com/saisuryaraj/UniversalTestingPlatform

GitHub Pages hosts the static practice lab. The FastAPI backend, database, and CLI still run locally with the steps below.

## Stack (P0)

| Layer | Technology |
|---|---|
| Frontend | React + TypeScript (Vite) |
| Backend | Python + FastAPI |
| Database | PostgreSQL + Alembic |
| Queue | Redis |
| Automation | Playwright (adapter interface) |
| CLI | Typer |

## Quick start

### 1. Infrastructure

Start Docker Desktop, then:

```powershell
cp .env.example .env
docker compose up -d
```

### 2. Backend

```powershell
cd backend
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -e ".[dev]"
alembic upgrade head
uvicorn app.main:app --reload --port 8000
```

API docs: http://127.0.0.1:8000/docs

### 3. Frontend

```powershell
cd frontend
npm install
npm run dev
```

Dashboard: http://127.0.0.1:5173

### 4. CLI

```powershell
cd backend
.\.venv\Scripts\Activate.ps1
utp --help
utp health
utp create-project "Demo Project"
utp smoke-browser https://example.com
```

### 5. Tests

```powershell
cd backend
pytest
```

## Roadmap alignment

- **P0 (this scaffold):** repo structure, API, models, migrations, dashboard shell, CLI, Playwright adapter, pytest
- **P1:** discovery, locators, manual tests, local execution, reporting
- **P2–P5:** advanced discovery, generation, remote workers, analytics
