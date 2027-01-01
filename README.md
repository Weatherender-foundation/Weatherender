<img src="https://avatars.githubusercontent.com/u/323290598?s=100&v=4" align="left" width="70" style="margin-right: 15px;" alt="Weatherender Logo">

# Weatherender

Production-grade weather application with a Flask web interface, a CLI tool, an async FastAPI v2 API, and a Go API v3 service in progress, built as a portfolio project demonstrating real-world engineering practices, has been developed by Alexey Lyapin.

[![CI](https://github.com/Weatherender-foundation/Weatherender/actions/workflows/ci.yml/badge.svg)](https://github.com/Weatherender-foundation/Weatherender/actions)
[![OpenSSF-Best-Practices](https://www.bestpractices.dev/projects/14676/badge)](https://www.bestpractices.dev/projects/14676)
[![PyPI](https://img.shields.io/pypi/v/weatherender)](https://pypi.org/project/weatherender/)
[![GHCR](https://img.shields.io/badge/GHCR-weatherender--api-blue)](https://github.com/Weatherender-foundation/Weatherender/pkgs/container/weatherender-api)
[![Codecov](https://codecov.io/github/Weatherender-foundation/Weatherender/graph/badge.svg?token=VIAZVWQ81B)](https://codecov.io/github/Weatherender-foundation/Weatherender)
<br/>
![Go](https://img.shields.io/badge/Go-00ADD8?style=flat&logo=go&logoColor=white)
![Python](https://img.shields.io/badge/Python-3776AB?style=flat&logo=python&logoColor=white)
![Gin](https://img.shields.io/badge/Gin-008ECF?style=flat&logo=gin&logoColor=white)
![Flask](https://img.shields.io/badge/Flask-000000?logo=flask&logoColor=white)
![FastAPI](https://img.shields.io/badge/FastAPI-009688?logo=fastapi&logoColor=white)
![GitHub-Actions](https://img.shields.io/badge/GitHub_Actions-2088FF?logo=githubactions&logoColor=white)
![Docker](https://img.shields.io/badge/Docker-2496ED?logo=docker&logoColor=white)
![License](https://img.shields.io/badge/license-AGPL--3.0-blue)

## Live Demo

This project follows the OpenSSF Best Practices passing baseline

**[weather-7icc.onrender.com](https://weather-7icc.onrender.com)**

> **Infrastructure Note:** Hosted on the Render free tier. A scheduled job on an external cron-job service requests the lightweight, database-free `/api/ping` endpoint every 10 minutes to help keep the application active.

### Availability and Known Limitations

- **Cold Starts:** Despite the cron-ping system, occasional "cold starts" (30–50s delays) may still occur due to Render's internal container recycling or rare service interruptions.
- **Database Pauses:** The production storage operates on a free Supabase instance. If the database receives absolutely no client traffic for 7+ consecutive days, Supabase will automatically pause the project. If this occurs, feel free to open an issue to request a manual wake-up.

Stack in production: Render (app) + Supabase (PostgreSQL) + Upstash (Redis).

<details>
  <summary><b>📸 View interface preview</b></summary>
  <br>
  <img src="docs/Preview.png" alt="Weatherender forecast" width="600">
</details>

#### Also see the [GitHub Wiki](https://github.com/Weatherender-foundation/Weatherender/wiki)

## Table of Contents

- [Live Demo](#live-demo)
- [Table of Contents](#table-of-contents)
- [Install](#install)
- [Features](#features)
- [Quick Start (Docker)](#quick-start-docker)
- [Go API v3 (Local)](#go-api-v3-local)
- [Running the CLI](#running-the-cli)
- [API](#api)
- [Performance \& Caching Strategy](#performance--caching-strategy)
- [Performance Testing](#performance-testing)
- [Documentation](#documentation)
- [Running Tests](#running-tests)
- [Repository Map with Graphify](#repository-map-with-graphify)
- [Engineering Standards \& Git Flow](#engineering-standards--git-flow)
- [Roadmap \& Future Enhancements](#roadmap--future-enhancements)
- [Project Structure \& Architecture](#project-structure--architecture)
- [Engineering Challenges \& Bug Investigations](#engineering-challenges--bug-investigations)
- [About the Author](#about-the-author)
- [License](#license)

## Install

### Python package (CLI)

```bash
pip install weatherender
weatherender
```

Requires Python 3.13+ and a configured `.env`. At minimum you'll need:

- `WEATHER_API_KEY` — free key from [weatherapi.com](https://www.weatherapi.com/)
- `SECRET_KEY` — generate with `python -c "import secrets; print(secrets.token_hex(32))"`
- `DATABASE_URL` — a reachable PostgreSQL instance; the CLI logs every request (success or failure) to it

Simply importing the package (e.g. as a dependency, or via tooling) does **not** require any of these — they're only needed to actually run `weatherender`.

### Docker image (API)

```bash
docker pull ghcr.io/weatherender-foundation/weatherender-api:latest
```

For the full local stack (web + api + postgres + redis) use Docker Compose below.

## Features

- 🌦 Current weather + 3-day forecast via [WeatherAPI](https://www.weatherapi.com/)
- ❄️ Advanced Snow Surface Condition Index(SSCI): a unique algorithmic snow condition and quality detection system (featuring statuses like *Dry champagne powder!*, *Ice crust*, *Spring slush*, *Wind slab*, etc.). The analysis evaluates diurnal temperature cycles, wind speed, snow density, and 24-hour precipitation metrics.
- 🖥 Web interface (Flask) and CLI tool, sharing a common service/model layer
- 📍 Automatic city detection by IP (with fallback chain: ip-api.com → ipinfo.io)
- 🗄 PostgreSQL persistence via SQLAlchemy + Alembic migrations
- 🧹 Automated DB cleanup: background storage rotation powered by `APScheduler` (running weekly with a file-lock mechanism to prevent duplicate worker triggers) to safely stay within DB limits
- ✅ Input validation with Marshmallow (sync) and Pydantic v2 (async)
- 🛡️ Resilience & retries (`tenacity`): exponential backoff wrapper for upstream WeatherAPI calls (synchronous for v1 Flask `requests`, asynchronous non-blocking for v2 FastAPI `httpx`)
- 🚦 Rate limiting & protection: granular per-worker rate limiting (`flask-limiter` for v1, `slowapi` for v2), confirmed experimentally via `src/weatherender/scripts/check_limit.sh` (400 sequential requests, graceful `429 Too Many Requests` degradation beyond the quota)
- 🐳 Fully containerized with Docker Compose
- 🐬 Docker image on GHCR: [`ghcr.io/weatherender-foundation/weatherender-api`](https://github.com/Weatherender-foundation/Weatherender/pkgs/container/weatherender-api)
- 🐍 Published on PyPI: [`pip install weatherender`](https://pypi.org/project/weatherender/)
- 🔄 CI/CD via GitHub Actions (build, migrate, health check, image publish)
- 🧪 Automated pytest coverage: unit, mocked service, Flask and FastAPI route, and real PostgreSQL integration tests
- 🔌 JSON REST API (`/api/weather` and `/api/v2/weather`) with interactive Swagger/OpenAPI docs
- 🐹 Go API v3 (in progress): Gin server on port `8003` with `GET /healthz`, environment-based config, JSON `slog` logging, and graceful shutdown
- ⚡️ Redis caching for WeatherAPI responses (TTL-based, graceful fallback on Redis unavailability)
- 📊 Prometheus metrics endpoint (`/metrics`) for observability
- ❤️ Readiness health check (`/health`) with Docker/Compose integration
- 🔒 Security hardening: secure headers (Talisman), request size limits, User-Agent validation
- 📝 Structured JSON logging
- 🚀 Load-tested with [k6](https://k6.io/) (smoke, load, stress, spike) — see [`docs/PERFORMANCE.md`](docs/PERFORMANCE.md)
- ☁️ Production cloud deployment: hosted on Render, integrated with Supabase (PostgreSQL) and Upstash (Redis), with a scheduled cron-job request to `/api/ping` to help maintain web service availability

### Tech Stack

- **Backend:** `Python 3.13`, `FastAPI (ASGI core)`, `Flask WSGI via WSGIMiddleware`, `Uvicorn`, `Gunicorn (gevent workers)`, `SQLAlchemy (sync/async)`, `Alembic`, `Marshmallow`, `Pydantic v2`, `Flask-Limiter`, `SlowAPI`, `Tenacity`
- **Go API v3 (in progress):** `Go 1.27`, `Gin`, `net/http`, `log/slog`
- **Database:** `PostgreSQL`
- **Infrastructure & DevOps:** `Docker`, `Docker Compose`, `GitHub Actions (CI/CD)`, `APScheduler (for db clear)`
- **Testing & Quality:** `Pytest`, `unittest.mock`, `Codecov`, `k6 (smoke, load, stress, spike)`, `go test -race`, `golangci-lint`
- **API & Docs:** `FastAPI Auto Docs (Swagger/ReDoc)`, `apispec`, `flask-swagger-ui (OpenAPI 3.0)`
- **Observability:** `prometheus-flask-exporter`, `structured JSON logging`
- **Security:** `flask-talisman`
- **Caching:** `Redis`, `redis-py`

## Quick Start (Docker)

> Prefer not to run it locally? Try the [live demo](https://weather-7icc.onrender.com) above.

1. Clone the repo and copy the environment template:

```bash
git clone https://github.com/Weatherender-foundation/Weatherender.git
cd Weatherender
cp .env.example .env
```

1. Fill in `.env` — at minimum you'll need a free API key from [weatherapi.com](https://www.weatherapi.com/) (`WEATHER_API_KEY`) and a `SECRET_KEY`:

```bash
python -c "import secrets; print(secrets.token_hex(32))"
```

1. Start the stack:

> Make sure Docker Desktop is installed

```bash
docker compose up -d
docker compose run --rm cli alembic upgrade head
```

1. Open [http://localhost:5001](http://localhost:5001) for the Flask-only process (UI + sync API).

   Open [http://localhost:8001](http://localhost:8001) for the combined process: FastAPI v2 **and** the same Flask app mounted via `WSGIMiddleware` (this is what production runs). Docs: [http://localhost:8001/v2/docs](http://localhost:8001/v2/docs).

Local ports (from `.env.example`):

| Service | Host port | Serves |
| --- | --- | --- |
| `web` | `5001` | Gunicorn + Flask only (UI, `/api/weather`, `/health`, `/apidocs`) |
| `api` | `8001` | Uvicorn + FastAPI + Flask mounted (v2 **and** v1/UI) |
| PostgreSQL | `5432` | — |
| Redis | `6379` | — |
| Test PostgreSQL | `5433` | — |

## Go API v3 (Local)

The Go API v3 service is in development. Step 1 exposes `GET /healthz` on port `8003`; weather endpoints are still served by the Python v1/v2 stack.

Requires Go 1.27+.

```bash
go run ./cmd/weatherender-api
curl http://localhost:8003/healthz
```

Response:

```json
{"status":"ok"}
```

The service reads `GO_REST_PORT` (default `:8003`), `LOG_LEVEL`, and the five `HTTP_*` timeout variables listed in `.env.example`. Go does not load `.env` files automatically; export the variables in your shell or configure them in your IDE before running.

## Running the CLI

The CLI displays a stylized ASCII Weatherender banner once when it starts, then prompts you to enter a city for the forecast.

Via Docker Compose:

```bash
docker compose run --rm cli weatherender
# or:
docker compose run --rm cli python -m weatherender.CLI.main
```

Via the PyPI package (after `pip install weatherender` and a local `.env`):

```bash
weatherender
```

## API

The app exposes a JSON REST API alongside the web UI.

| Endpoint | Method | Description |
| --- | --- | --- |
| `/api/v2/weather` | GET | High-performance async API v2 with Pydantic validation (rate limited: 25 req/min) |
| `/api/v2/health` | GET | Async DB health check |
| `/v2/redoc` | GET | Alternative FastAPI ReDoc documentation |
| `/v2/docs` | GET | Interactive FastAPI OpenAPI/Swagger documentation |
| `/api/weather` | GET | Get current weather + forecast for a city (`?city=Berlin`) |
| `/api/apispec.json` | GET | Raw OpenAPI 3.0 specification (v1) |
| `/health` | GET | Readiness check (verifies DB connectivity) |
| `/metrics` | GET | Prometheus metrics |
| `/api/ping` | GET | Ping endpoint for uptime monitors (no DB connection) |
| `/healthz` | GET | Liveness check for the Go API v3 process (`:8003`, no DB connection) |
| `/apidocs` | GET | Interactive Swagger/OpenAPI documentation (v1) |

> `/api/weather` and `/api/v2/weather` responses are cached in Redis for 5 minutes (configurable via `REDIS_TTL`). If Redis is unavailable, the app falls back to fetching fresh data from WeatherAPI directly.
>
> `/healthz` is served by the Go API v3 process on `:8003`. The Go service does not have weather endpoints yet.

Full reference: [`docs/API.md`](docs/API.md).

## Performance & Caching Strategy

To ensure high performance and minimize reliance on external services, the application implements a multi-layered caching and optimization architecture:

- **Redis Integration:** Weather data fetched from WeatherAPI is cached in an Upstash Redis instance with a 5-minute TTL (`REDIS_TTL`). Subsequent requests for the same city are served instantly from the cache, saving external API quotas.
- **Graceful Degradation:** If the Redis instance becomes temporarily unavailable, the application automatically catches the exception and gracefully falls back to direct API fetching without disrupting the user experience.
- **Database Efficiency:** The scheduled cron job triggers a lightweight `/api/ping` route that does not open SQLAlchemy sessions or hit the database. This avoids creating redundant connections on the free Supabase tier, keeping the connection pool clean.

## Performance Testing

The application has been load, stress, and spike tested with [k6](https://k6.io/) — both against the live Render deployment and locally via Docker Compose. Full methodology and results, including a real bottleneck investigation (sync → gevent Gunicorn workers), are documented in [`docs/PERFORMANCE.md`](docs/PERFORMANCE.md). Scripts live in `load_tests/`.

### Running Load Tests Locally

k6 must be installed locally (it isn't bundled as a Docker Compose service). Smoke and load tests target the live Render deployment directly; stress and spike tests require the local stack running first.

#### 1. Smoke Test (Render — verify the live deployment is alive and stable)

```bash
k6 run load_tests/smoke.js
```

#### 2. Load Test (Render — realistic traffic across all endpoints)

```bash
k6 run load_tests/load.js
```

#### 3. Stress Test (local — find the system's breaking point) — [running locally](#quick-start-docker)

```bash
docker compose up -d
k6 run load_tests/stress.js
```

#### 4. Spike Test (local — validate resilience against sudden traffic bursts) — [running locally](#quick-start-docker)

```bash
docker compose up -d
k6 run load_tests/spike.js
```

## Documentation

| Document | Description |
|---|---|
| [Architecture](docs/ARCHITECTURE.md) | Component responsibilities, request/data flow, i... |
| [API Reference](docs/API.md) | Full API reference (endpoints, params, errors, rate limi... |
| [Accessibility](ACCESSIBILITY.md) | Accessibility goals and testing guidance |
| [Deployment](docs/DEPLOYMENT.md) | Production setup on Render + Supabase + Upstash |
| [Performance](docs/PERFORMANCE.md) | k6 load-testing methodology and results |
| [SSCI](docs/SSCI.md) | Snow Surface Condition Index algorithm |
| [FAQ](docs/FAQ.md) | Frequently asked questions |
| [GitHub Wiki](https://github.com/Weatherender-foundation/Weatherender/wiki) | Additional project documentation and guides |
| [Troubleshooting](docs/TROUBLESHOOTING.md) | Common problems and solutions |
| [Roadmap](docs/ROADMAP.md) | Planned and completed features |
| [Releasing](docs/RELEASING.md) | How to cut a new release |
| [Changelog](CHANGELOG.md) | Project history |

### Community & Governance

| Document | Description |
|---|---|
| [Contributing](CONTRIBUTING.md) | How to contribute |
| [Code of Conduct](CODE_OF_CONDUCT.md) | Community standards |
| [Security Policy](SECURITY.md) | How to report vulnerabilities |
| [Maintainers](MAINTAINERS.md) | Current maintainers |
| [Authors](AUTHORS.md) | Project authors and attribution |
| [Support](SUPPORT.md) | How to get help |
| [Governance](GOVERNANCE.md) | Decision-making process |
| [Antitrust Policy](ANTITRUST.md) | Rules for competition-sensitive discussions |
| [Third-Party Notices](THIRD-PARTY.md) | Direct dependencies and external services |
| [Adopters](ADOPTERS.md) | Public adoption and integration listings |
| [Trademark Policy](TRADEMARKS.md) | Rules for project names and branding |
| [Citation](CITATION.cff) | How to cite Weatherender |

## Running Tests

Tests require a dedicated PostgreSQL test container (kept separate from the dev/prod database):

```bash
docker compose up -d weather_test_db
DATABASE_URL="postgresql://test_user:test_password@localhost:5433/test_weather_db" alembic upgrade head
pytest -v
```

Via Compose (same path as CI):

```bash
docker compose run --rm --user "$(id -u):$(id -g)" -v "$PWD":/app cli pytest tests/ --cov=. --cov-report=xml --asyncio-mode=auto
```

Note: `test_cache.py` mocks the Redis client directly and does not require a running Redis instance.

### Go API tests

The Go tests need no PostgreSQL or Redis containers:

```bash
go test -race -count=1 ./...
go test -race -count=1 -tags=integration ./...
go vet ./...
golangci-lint run ./...
```

`internal/config` and `internal/httpapi` hold unit tests. `internal/app/app_integration_test.go` uses the `integration` build tag and binds an ephemeral localhost port to exercise the full server lifecycle. Pass `-tags=integration` when running those tests or when configuring gopls for VS Code.

## Repository Map with Graphify

The repository uses [Graphify](https://github.com/safishamsi/graphify) to build a knowledge graph of the codebase for tracing modules, dependencies, and architecture.

### Initial Setup

Install Graphify and register the OpenCode integration:

```bash
pipx install graphifyy
graphify install --platform opencode
```

### Updating the Graph

Refresh the knowledge graph after code changes:

```bash
graphify update .
```

The current artifacts are written to `graphify-out/GRAPH_REPORT.md` (architecture report) and `graphify-out/graph.json` (raw graph data). The interactive view is available in `graphify-out/graph.html`.

### Automatic Updates with Git Hooks

Install the post-commit hook to update the graph automatically after each commit:

```bash
graphify hook install
```

The hook re-extracts changed code files and rebuilds `GRAPH_REPORT.md` and `graph.json`. Documentation and image changes still require a manual `graphify update .` run.

## Engineering Standards & Git Flow

This repository strictly adheres to professional enterprise software development practices:

- **Feature Branching:** Every bug fix, optimization, and component expansion is developed in isolated branches (`feature/*`, `fix/*`) to ensure the `main` branch remains stable and deployable at all times.
- **True Merging:** The project utilizes explicit merge commits via the `--no-ff` (no fast-forward) strategy to preserve a rich, readable, and non-linear history of architectural iterations.
- **Conventional Commits:** Commit messages are standardized using semantic prefixes (`feat:`, `fix:`, `docs:`, `refactor:`, `tests:`) to provide transparency in project growth and documentation maintenance.
- **Issue-Driven Post-Mortems:** Real infrastructure incidents and complex bug fixes are documented in the repository's closed Issues as production post-mortems, tracking root cause analysis and technical resolutions.
- **Automated CI/CD & Safe Deployment:** Automated integration via GitHub Actions. The Python job runs Ruff, Mypy, and the full Pytest suite inside Docker Compose; the Go job runs `gofmt`, `go build`, `go vet`, race-enabled unit and integration tests, and `golangci-lint`. Render deployment waits for both jobs to pass.

## Roadmap & Future Enhancements

The next major architectural evolution of **Weatherender** is fully planned:

- [ ] **API/V3 REST API with GIN and PGX (in progress)**
  Rewrite the API in Go (Gin framework) with PostgreSQL access via PGX. Step 1 is complete: Gin server lifecycle, `/healthz`, environment config, tests, and CI. Weather endpoints, Redis, PostgreSQL, rate limiting, and deployment are next.
- [ ] **Dynamic Radar Maps:** Integrate interactive precipitation radar and dynamic weather maps using GIS/Leaflet tools to visualize snow and rain fronts
- [x] **Asynchronous API v2 (FastAPI Integration):** High-performance `api/v2` microservice using **FastAPI** (`asyncio`, `asyncpg`, `httpx`, `Pydantic v2`) mounted alongside Flask via `WSGIMiddleware`
- [x] **Python package & GHCR image:** Installable `weatherender` on PyPI and published API image on GitHub Container Registry
- [ ] **User Authentication & Custom Alerts:** Implement secure JWT or session-based user authentication via Supabase Auth, allowing skiers to save favorite resorts and customize automated notification limits

See full roadmap [ROADMAP](docs/ROADMAP.md)

## Project Structure & Architecture

The Go API v3 module lives at the repository root:

```text
cmd/weatherender-api/   # thin entrypoint and signal handling
internal/app/           # HTTP server lifecycle and graceful shutdown
internal/config/        # environment config and validation
internal/httpapi/       # Gin router and handlers
```

The installable Python package lives under `src/weatherender/`:

```text
src/weatherender/
├── WEB/          # Flask UI + v1 JSON API (Compose `web`, port 5001 — Flask only)
├── API/          # FastAPI v2 + mounted Flask (Compose `api` / Render / GHCR, port 8001)
├── CLI/          # console script: weatherender
├── config.py
├── models.py
├── services.py
├── cache.py
├── schemas.py
└── snow.py
```

Locally, Compose runs `web` (port **5001**, Flask only) and `api` (port **8001**, FastAPI + Flask via `WSGIMiddleware`) as separate containers. Production and GHCR use only the API image, so one uvicorn process serves both stacks — the same shape as local `:8001`. The Go API v3 runs separately with `go run ./cmd/weatherender-api` on port **8003** and does not replace the Compose services yet.

Full breakdown, component responsibilities, and request/data flow diagrams: [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md).

![Project architecture](./docs/architecture.svg)

## Engineering Challenges & Bug Investigations

A full technical deep-dive into blockers, edge cases, and architectural updates can be tracked in closed [Project Issues](https://github.com/Weatherender-foundation/Weatherender/issues). Key production-level engineering challenges solved during development include:

### 1. Database Pollution Mitigation & HTTP HEAD Short-Circuiting ([Issue #9](https://github.com/Weatherender-foundation/Weatherender/issues/9))

- **The Incident (Post-Mortem):** Continuous 10-minute uptime checks from [UptimeRobot](https://uptimerobot.com) targeting the root route (`/`) were heavily polluting the operational logs and telemetry within the Supabase PostgreSQL storage layer, triggering unintended database writes and accumulating thousands of empty automated tracking rows.
- **Root Cause Analysis:** The external monitor was explicitly configured to use the `HTTP HEAD` method. However, because Flask by default implicitly converts unhandled `HEAD` requests to `GET` on routes without explicit declaration, the request bypassed custom `User-Agent` string filtering layers. This initiated a redundant `SessionLocal()` DB connection and triggered execution of an unpredictable insert query lifecycle on every health probe.
- **Engineering Solution & Shield:**
  1. Updated the internal `/api/ping` route configuration within `api_routes.py` to explicitly support both `GET` and `HEAD` methods to handle direct infrastructure probes natively.
  2. Overhauled the core index (`/`) route decorator in `app.py` by introducing explicit `HEAD` support (`methods=["GET", "POST", "HEAD"]`).
  3. Placed a high-priority, zero-cost early return check (`if request.method == "HEAD": return ""`) at the very first line of execution.
- **Results:** Database pollution was successfully brought down to **0%**, server resources were completely preserved, and database sessions are now never initialized for non-human monitoring traffic.

### 2. Flask-Limiter Blueprint Registry Mismatch & Circular Dependency Resolution ([Issue #10](https://github.com/Weatherender-foundation/Weatherender/issues/10))

- **The Incident:** During pre-merge manual load testing using a custom `check_limit.sh` script (firing 400 sequential requests), the automated uptime monitor health checks against `/api/ping` consistently failed with `429 Too Many Requests`. The endpoint kept throttling traffic even though an explicit `limiter.exempt(ping)` rule was active in `app.py`.
- **Root Cause Analysis:** A deep-dive revealed a lifecycle mismatch in how `flask-limiter==4.1.1` registers routes. When applying a blueprint-wide limit (`api_bp`), the `@limiter.exempt` decorator failed because it looked up the bare function name, whereas Flask resolves the request's endpoint at dispatch time using the prefixed name (`api.ping`). Furthermore, attempting to apply decorators directly inside `api_routes.py` introduced immediate circular imports between `app.py` and the routing module.
- **Engineering Solution:**
  1. Broke the circular dependency chain by decoupling the `Limiter` instance instantiation, moving it into an uninitialized state inside a newly designed infrastructure layer: `src/weatherender/WEB/extensions.py`.
  2. Late-bound the engine during the application factory setup in `app.py` via `limiter.init_app(app)`.
  3. Dropped the fragile blueprint-wide mapping logic entirely. Instead, explicitly declared per-route limits using `@limiter.limit("25 per minute")` directly on the protected production endpoints (`get_weather` and `get_apispec`), leaving the critical `/api/ping` route cleanly undecorated and inherently immune to rate-limiting blocks.
- **Results:** Re-running the 400-request load test confirmed 100% success on `/api/ping` (returning pure `200 OK` metrics alongside expected gevent network socket resets), while public endpoints correctly isolated and blocked aggressive traffic bursts.

---

## About the Author

```text
It's been developing since I was 13 years old.
```

I'm an active alpine skier (currently holding the 2nd adult sports rank and training for the 1st) and a full-time student at **Gymnasium 1514**. Due to intensive academic tracking and a demanding winter training schedule on the ski slopes, my development velocity temporarily transitions into a maintenance phase during the winter season — full-scale feature development resumes during the next summer cycle.

I also write about the engineering side of this project on my [Habr profile](https://habr.com/en/users/LyapinAlexey/).

---

## License

This project is licensed under the **GNU Affero General Public License v3.0 (AGPL 3.0)**.

You may use, modify, distribute, and use this project commercially under the
terms of [LICENSE](./LICENSE). Please preserve the copyright, license, and
attribution notices. Project names and branding are covered separately by
[TRADEMARKS.md](./TRADEMARKS.md).

For licensing, attribution, or trademark questions, contact the maintainer:

<p align="center">
  <a href="mailto:alexey.lyapin.inbox@gmail.com" style="display: inline-block; margin-bottom: 8px;">
    <img src="https://img.shields.io/badge/Email-lehacomp16%40gmail.com-blue?style=for-the-badge&logo=gmail&logoColor=white" height="32" alt="Email" />
  </a>
  <br>
  <a href="https://t.me/LyapinAlexey" style="display: inline-block;">
    <img src="https://img.shields.io/badge/Telegram-%40LyapinAlexey-2CA5E0?style=for-the-badge&logo=telegram&logoColor=white" height="32" alt="Telegram" />
  </a>
</p>

---

<p align="center">
  &copy; 2026 Weatherender Foundation · Created and maintained by Alexey Lyapin.<br>
  Licensed under the <a href="./LICENSE">GNU AGPL v3.0</a>.<br>
  Project name and branding are covered by <a href="./TRADEMARKS.md">separate terms</a>.
</p>
