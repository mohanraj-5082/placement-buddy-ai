# Placement Buddy AI: Backend

FastAPI backend for Placement Buddy AI.

**Current scope (Phase 6.1):** project setup, typed configuration, PostgreSQL connectivity, and two health endpoints. There is no authentication yet. Those endpoints are added in later phases.

| Stack | Version |
|---|---|
| Python | 3.12 |
| FastAPI | 0.168.4 |
| SQLAlchemy | 2.1.10 |
| Psycopg | 3.3.10 |
| Pydantic Settings | 2.16.4 |
| PostgreSQL | 16 (local, Docker) |

## Requirements

- Windows 11 with **Python 3.12** (`py -3.12 --version` should work).
- **Docker Desktop**, running with the WSL2 backend.
- **Port 5432** free on your machine.

## First-time setup (PowerShell)

Run these from the project root, `placement-buddy-ai`.

```powershell
cd backend

# 1. Create the virtual environment (Windows-specific; do not copy .venv from another machine)
py -3.12 -m venv .venv
.\.venv\Scripts\Activate.ps1

# If activation is blocked by execution policy, allow local scripts for your user only:
#   Set-ExecutionPolicy -Scope CurrentUser RemoteSigned

# 2. Install the exact, hash-verified dependency set
python -m pip install --upgrade pip
pip install --require-hashes -r requirements.lock

# 3. Create your local configuration (git-ignored)
Copy-Item .env.example .env
```

Open `backend\.env` and replace **both** `CHANGE_ME` values with the **same** strong password. The `DATABASE_URL` line and the `POSTGRES_PASSWORD` line must match. Use a password manager to generate it. Do not commit `.env`.

## Start the local database

```powershell
docker compose up -d postgres
docker compose ps
```

Wait until the `STATUS` column shows `healthy`. The database data lives in the named Docker volume `placement_buddy_pgdata`, so it survives restarts.

**If port 5432 is already in use**, the container will fail to start. Find the owner first:

```powershell
Get-NetTCPConnection -LocalPort 5432 -State Listen | Select-Object OwningProcess
```

Stop that program, or choose another port deliberately: change `POSTGRES_PORT` and the port in `DATABASE_URL` together. Nothing changes silently.

## Run the API

```powershell
uvicorn "app.main:create_app" --factory --reload --host 127.0.0.1 --port 8000
```

Check the endpoints from a second PowerShell window:

```powershell
curl.exe -i http://127.0.0.1:8000/healthz   # 200: the process is running
curl.exe -i http://127.0.0.1:8000/readyz    # 200: the database answers; 503: it does not
```

In `development` mode, interactive API documentation is at `http://127.0.0.1:8000/docs`. It is disabled when `APP_ENV=production`.

## Quality checks

Run these from `backend` with the virtual environment active:

```powershell
python -m ruff check .
python -m ruff format --check .
python -m mypy
python -m pytest
```

The PostgreSQL integration test (`test_readyz_passes_against_real_database`) is skipped unless `TEST_DATABASE_URL` is set. To run it against the local container:

```powershell
$env:TEST_DATABASE_URL = "postgresql+psycopg://placement_buddy:<your-password>@127.0.0.1:5432/placement_buddy"
python -m pytest -v
```

Replace `<your-password>` with the value you set in `.env`. Do not commit that line.

## Stop and clean up

```powershell
docker compose stop postgres   # stop, keep all data
docker compose down            # remove the container, keep the data volume
docker compose down -v         # DELETES the local database and its data. Only when you mean to.
```

## Configuration reference

All settings are read from environment variables, or from `backend\.env`. Names are case-insensitive. The application will not start without `DATABASE_URL`.

| Variable | Default | Notes |
|---|---|---|
| `APP_ENV` | `development` | `development`, `test`, or `production`. Production disables `/docs` and requires `sslmode=require` in `DATABASE_URL`. |
| `LOG_LEVEL` | `INFO` | `DEBUG`, `INFO`, `WARNING`, or `ERROR` |
| `DATABASE_URL` | *(required)* | Must use the psycopg driver: `postgresql+psycopg://...`. Treated as a secret. |
| `DB_POOL_SIZE` | `5` | Connections kept open (1 to 50) |
| `DB_MAX_OVERFLOW` | `5` | Extra connections allowed under load (0 to 50) |
| `DB_POOL_TIMEOUT_SECONDS` | `10` | How long a request waits for a pooled connection |
| `DB_CONNECT_TIMEOUT_SECONDS` | `5` | How long a new connection may take before failing |
| `DB_ECHO` | `false` | Logs every SQL statement. Use only while debugging. |
| `CORS_ORIGINS` | `http://localhost:5173,http://127.0.0.1:5173` | Comma-separated exact browser origins allowed to call the API. Add the deployed Vercel origin in production; do not use wildcards for a credentialed deployment. |

Docker Compose also reads `POSTGRES_DB`, `POSTGRES_USER`, `POSTGRES_PASSWORD`, and `POSTGRES_PORT` from the same `.env` file. `POSTGRES_PASSWORD` has no default, so Compose refuses to start without it.

## Project layout

```
backend/
  app/
    main.py            application factory (create_app)
    core/config.py     typed settings (Pydantic Settings)
    db/session.py      SQLAlchemy engine and session factory (psycopg 3)
    db/base.py         declarative base for models (Phase 6.2)
    api/health.py      GET /healthz and GET /readyz
    api/deps.py        dependencies: settings, database session
    schemas/           response models
  tests/               configuration, health, and integration tests
  docker-compose.yml   local PostgreSQL 16 with a persistent volume
  pyproject.toml       dependency pins and tool configuration
  requirements.lock    hash-verified lock file for all platforms
  .env.example         variable names and placeholders only
```

## Troubleshooting

- **`DATABASE_URL` error on startup:** the value is missing, or it doesn't start with `postgresql+psycopg://`. Check `.env`.
- **`/readyz` returns 503:** the database isn't reachable. Run `docker compose ps`. The container should be `healthy`. The API log names only the exception type, never the connection details.
- **`password authentication failed`:** `DATABASE_URL` and `POSTGRES_PASSWORD` don't match. If you changed the password after the volume was created, the old password still applies. Either restore it or run `docker compose down -v` to recreate the database (this erases its data).
- **`Activate.ps1 cannot be loaded`:** run the execution-policy command shown in the setup steps.
- **Hash mismatch during `pip install`:** re-download the project. Don't edit `requirements.lock` by hand.
