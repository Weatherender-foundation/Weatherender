# Project Context: Weatherender Go API v3

Updated: 2027-01-01

Branch: `feature/go-api-v3`

## How we work

- The user knows Python and is new to Go. Explanations use Python comparisons where useful.
- By default, the agent does not edit repository files. The user writes code unless they explicitly ask the agent to write, create, or fix something.
- The agent gives structure, contracts, function purposes, hints, and reviews. Ready-made code stays minimal unless the user asks for it.
- Each step follows the same format: goal, short theory, file structure, contracts, task, and review.
- The agent checks changes against `AGENTS.md`, the Uber Go Style Guide, and Effective Go.
- The user does not share real `.env` values. Never ask for secrets; only variable names matter.
- Code comments and docs use English. Conversation with the user is in Russian.

## Goal and scope

Rewrite the Python backend logic in Go as an independent API v3 service. Build it with Gin and pgx, inside the existing repository and alongside the Python v1/v2 stack. Do not remove the Python code. The default HTTP port is `8003`.

In scope for Go API v3:

- Independent HTTP API under `/api/v3` with no bundled UI.
- Backend and domain logic from Python: configuration, JSON logging, WeatherAPI client, elevation lookup, IP geolocation fallback, snow classification, response assembly, attribution, Redis cache, rate limiting, PostgreSQL request history, health/readiness, and background cleanup tasks.
- Background jobs and their scheduler. They are required, not optional.
- Operational endpoints at the root: `/healthz` and `/readyz`.

Out of scope for the first API v3 delivery:

- Flask UI: templates, static assets, browser JS, i18n, CSS, `bg_class`, bot user-agent handling, session-based API key input, and Flask-specific security headers.
- CLI: `CLI/main.py`, `banner.py`, terminal rendering, and printer helpers.
- Legacy Flask v1 routes (`/`, `/api/weather`, `/api/apispec.json`) and the Python v1/v2 services stay untouched in Python.
- A future UI may consume Go API v3, but it is not a priority and is not part of the current work.

## Current state

### Completed

- Created the Go module layout:
  - `cmd/weatherender-api/main.go` keeps `main` thin, creates the signal context, calls `run(ctx) error`, logs returned errors once, and exits with code `1` on failure.
  - `internal/app/app.go` implements `Run(ctx context.Context) error` with config loading, JSON `slog` logging, Gin mode selection, HTTP server timeouts, `net.ListenConfig` binding, and graceful shutdown.
  - `internal/httpapi/router.go` builds a `gin.New()` router with `GET /healthz` returning `{"status":"ok"}`.
- Implemented `internal/config/config.go` with environment loading, defaults, and validation.
- Added table-driven tests in `internal/config/config_test.go`.
- Added `internal/httpapi/router_test.go` covering `/healthz` and unknown routes.
- Added `internal/app/app_integration_test.go` with `//go:build integration` tests for startup, health checks, shutdown, and busy-port errors.
- Updated `.env.example` with all HTTP timeout variables.
- Removed the old placeholder `cmd/main.go` (`package cmd`, no entry point).
- Ran `go mod tidy`; Gin is a direct dependency in `go.mod` and `go.sum`.
- Added the `Go API` job to `.github/workflows/ci.yml` with formatting, build, vet, unit tests, integration tests, and golangci-lint. Render deployment depends on both `build` and `go`.
- Updated `README.md`, `docs/`, `CONTRIBUTING.md`, `THIRD-PARTY.md`, `SECURITY.md`, `AGENTS.md`, `ANTITRUST.md`, and `.github/PULL_REQUEST_TEMPLATE.md` for Go API v3, port `8003`, Go checks, and Go dependencies.
- Added a `2027-01-01` changelog entry in `CHANGELOG.md`.

### Configuration contract

`config.Load() (Config, error)` reads the process environment, applies defaults, and validates input. It never logs or panics.

| Variable | Default | Validation |
| --- | --- | --- |
| `GO_REST_PORT` | `:8003` | Trimmed; empty means default |
| `HTTP_READ_HEADER_TIMEOUT` | `5s` | `time.ParseDuration`; must be positive |
| `HTTP_READ_TIMEOUT` | `10s` | `time.ParseDuration`; must be positive |
| `HTTP_WRITE_TIMEOUT` | `15s` | `time.ParseDuration`; must be positive |
| `HTTP_IDLE_TIMEOUT` | `60s` | `time.ParseDuration`; must be positive |
| `HTTP_SHUTDOWN_TIMEOUT` | `10s` | `time.ParseDuration`; must be positive |
| `LOG_LEVEL` | `info` | `debug`, `info`, `warn`, `error`; case-insensitive, trimmed |

Timeout purposes:

- `ReadHeaderTimeout` limits how long a client may send request headers.
- `ReadTimeout` limits reading the whole request.
- `WriteTimeout` bounds handler work and response writing, including upstream calls.
- `IdleTimeout` closes idle keep-alive connections.
- `ShutdownTimeout` is the grace period for in-flight requests during shutdown.

### Config implementation notes

- `Load` delegates to `loadHTTPConfig` and `loadLogLevel`.
- `positiveDuration` handles empty values, parsing, positive-duration validation, and error context for all timeout variables.
- `loadHTTPConfig` uses a local slice of `{env, fallback, target *time.Duration}` entries to fill all timeout fields. If pointers feel unclear, this loop can be expanded into explicit blocks without changing behavior.
- Errors wrap parser failures with `%w` and name the failing variable.
- Gin is imported by `internal/httpapi` and `internal/app`, so it stays a direct dependency after `go mod tidy`.

### Upcoming configuration for API v3

Python environment variables and constants that Go v3 still needs to replace:

| Variable or constant | Python behavior | Go API v3 requirement |
| --- | --- | --- |
| `WEATHER_API_KEY` | Optional per request/session key; missing key returns `upstream_error` before cache lookup | Load through config; decide fail-fast startup vs request-time error in the config/API contract step |
| `DATABASE_URL` | Normalizes `postgres://` to `postgresql://`; lazy SQLAlchemy engine with pool 10 and overflow 20 | Required for request history, readiness, and cleanup; configure pgxpool; validate at startup |
| `REDIS_URL` | Default `redis://cache:6379` | Redis client for response/elevation cache; cache failures must not fail requests |
| `REDIS_TTL` | Default `300` seconds | Default cache TTL; elevation cache uses its own `86400` seconds |
| `WEATHER_URL` | Constant `https://api.weatherapi.com/v1/forecast.json` | Upstream forecast URL; keep timeout `5s` and retry policy below |
| Open-Meteo elevation URL | `https://api.open-meteo.com/v1/elevation?latitude=...&longitude=...`; timeout `3s` | Elevation lookup with cache key `elevation:<lat>:<lon>` and TTL `86400` |
| IP geolocation URLs | `http://ip-api.com/json/<ip>`, then `https://ipinfo.io/<ip>/json`; timeout `3s` each | Fallback chain and `"London"` default |
| `SECRET_KEY`, `FLASK_DEBUG`, `FLASK_PORT` | Flask session/debug server settings | Not needed for API v3; may be needed if UI is attached later |

### `.env` handling

Go does not load `.env` files automatically. `os.Getenv` only sees the process environment. For local runs, load `.env` through the shell, IDE run configuration, or Docker Compose. Tests isolate environment changes with `t.Setenv` and must not depend on a real `.env` file.

## Python to Go API v3 parity inventory

### Module disposition

| Python file or area | Behavior | Go API v3 handling |
| --- | --- | --- |
| `src/weatherender/config.py` | Env loading, URL normalization, log level validation | Extend existing `internal/config` with API v3 env vars; skip Flask-only settings |
| `src/weatherender/logging_config.py` | JSON logging setup | Already replaced by `slog` JSON handler |
| `src/weatherender/project_metadata.py` | `PROJECT_ATTRIBUTION` constants | Port attribution to Go and include in weather response |
| `src/weatherender/services.py` | Sync WeatherAPI, elevation, IP geolocation, cache | Replace with one Go implementation, no sync/async duplication |
| `src/weatherender/API/async_services.py` | Async WeatherAPI duplicate | Same Go client; preserve parity behavior and tests |
| `src/weatherender/snow.py` | Snow condition classification | Port to a pure Go domain package with golden tests against Python cases |
| `src/weatherender/cache.py` | Sync Redis JSON cache | Unified Go Redis cache |
| `src/weatherender/API/async_cache.py` | Async Redis JSON cache | Unified Go Redis cache; fail-open behavior |
| `src/weatherender/models.py` | `weather_requests` ORM model | Go model/repository for request history and cleanup |
| `src/weatherender/API/async_db.py` | Async PostgreSQL engine/session | pgxpool connection setup in Go |
| `src/weatherender/dbclear.py` | Delete requests older than one calendar month | Go background job logic |
| `src/weatherender/WEB/scheduler.py` | Weekly scheduler with file lock leader | Go scheduler with safe leader coordination and graceful shutdown |
| `src/weatherender/API/main.py` | FastAPI v2 endpoints, app lifespan, rate limit, docs | Map behavior to Go `/api/v3` routes and middleware; add `/readyz` |
| `src/weatherender/API/pydantic_schemas.py` | Query validation and response models | Go DTOs and validation; current v2 error shape is not copied, v3 uses Step 2 error envelope |
| `src/weatherender/schemas.py` | City length validation | Shared validation for v3 query/DTO |
| `src/weatherender/WEB/api_routes.py` | Flask v1 `/api/weather`, `/api/apispec.json`, `/api/ping` | Legacy v1 not ported; `/api/ping` replaced by `/healthz`; OpenAPI v3 replaces apispec |
| `src/weatherender/WEB/app.py` | Flask UI `/`, `/health`, IP default city, elevation lapse correction, hourly/daily formatting | UI out of scope; decide whether elevation/lapse correction and hourly/daily shaping belong in API v3 contract so future UI does not duplicate them |
| `src/weatherender/bg_class.py` | CSS background class mapping | UI-only; out of scope |
| `src/weatherender/CLI/main.py`, `src/weatherender/banner.py` | CLI client, terminal banner, printing | Explicitly excluded by user |
| `src/weatherender/WEB/extensions.py`, `swagger_config.py`, `gunicorn_*` | Flask rate limiter memory storage, Swagger UI, deployment wrappers | Replace with Go middleware, `api/openapi/v3.yaml`, and Go deployment |
| `alembic/versions/*` | `weather_requests` table and `coordinates` column | Preserve compatible schema; migration ownership still open |

### Endpoints and response contract

Python v2 baseline to carry into API v3:

- `GET /api/v2/weather?city=...` becomes `GET /api/v3/weather`.
  - `city` is required, trimmed, length `1..100`; empty, whitespace-only, missing, or too long input is rejected. Python v2 returns `422`; v3 status/error shape is defined by Step 2.
  - Rate limit: `25/minute` per client IP. `/healthz` and `/readyz` are not rate-limited.
  - Flow: validate input -> check WeatherAPI key -> read cache -> call WeatherAPI -> record request history -> compute `snow_state` and `snow_forecast` -> attach attribution -> return JSON.
  - Response fields: `location` object, `current` object, `forecast` object, `snow_state` (`{"status": "..."}`), `snow_forecast` (`[{"date": "...", "snow_state": {"status": "..."}}]`), `attribution` object.
  - Without forecast days: `snow_state` is `{"status": "No snow data"}` and `snow_forecast` is `[]`.
  - Attribution fields and values: `copyright: "© 2026 Weatherender Foundation"`, `author: "Alexey Lyapin"`, `license: "GNU Affero General Public License v3.0"`, `license_url: ".../LICENSE"`, `trademarks_url: ".../TRADEMARKS.md"`.
- `GET /api/v2/health` becomes operational `GET /readyz`: execute `SELECT 1`; return `200 {"status":"ok"}` when PostgreSQL works, `503` when it fails. `/healthz` stays process liveness without dependencies.
- OpenAPI contract lives at `api/openapi/v3.yaml`; interactive Swagger UI is not a v3 priority.
- Python v2 error statuses for parity: `city_not_found` -> `404`, other upstream errors -> `502`, rate limit -> `429`, validation -> `422`. v3 uses one error envelope from Step 2, not Python's `{"detail": ...}` shape.

### WeatherAPI client

- Endpoint: `https://api.weatherapi.com/v1/forecast.json`.
- Query params: `key`, `q`, `days=3`, `aqi=yes`, `alerts=no`, `lang=en`.
- City normalization: strip whitespace; coordinates become `lat,lon`; cache key is `weather:<city.strip().lower()>`.
- API key check happens before cache lookup. Missing key returns `upstream_error` with message `API key is missing. Please provide a valid WeatherAPI key.`.
- Timeout: `5s` per attempt. Retries: 3 attempts total, exponential wait with multiplier `1`, min `0.2s`, max `2.0s`; retry transport errors and `5xx`; do not retry `4xx`.
- Error mapping:
  - `401`/`403` -> `upstream_error`, invalid API key message, API `502`.
  - `400` -> `city_not_found`, `City '<city>' not found.`, API `404`.
  - Missing `application/json` in `Content-Type` -> `upstream_error`, invalid response format/VPN message, API `502`.
  - Other non-`200` -> `upstream_error`, `Weather service error. Status code: <n>`, API `502`.
  - Invalid JSON on `200` -> `upstream_error`, response parsing message, API `502`.
  - Network failure after retries -> `upstream_unavailable`, network error message, API `502`.
- Successful upstream JSON is cached as parsed JSON with default TTL; errors are not cached.
- Async Python client used httpx limits `max_connections=100`, `max_keepalive_connections=20`; Go HTTP transport should set explicit connection limits and timeouts.

### Snow classification

Port `get_snow_state` and `_snow_status` to a pure Go package and keep Python test cases as golden parity tests:

- Defaults: `temp_c=0`, `min_temp_c=0`, `max_temp_c=0`, `humidity=50`, `snow_depth_cm=0`, `snow_24h_cm=0`, `wind_kph=0`, `cloud_cover=0`, `condition_text=""`, `prev_day_max_temp=0`, `totalprecip_mm=0`, `will_it_snow=0`, `totalsnow_cm=0`.
- Snow density: `totalprecip_mm / (snow_24h_cm * 10)` when `snow_24h_cm > 0`, otherwise `0.1`.
- Classification order:
  1. `No snow` when `temp_c > 15` or (`will_it_snow == 0` and `totalsnow_cm <= 0` and `snow_depth_cm <= 0`).
  2. `Ice crust` when snow depth or 24h snow exists, a freeze/thaw or ice signal exists (`max_temp_c > 0 and min_temp_c < 0`, `prev_day_max_temp > 2`, condition contains `ice` or `freezing`), and `snow_24h_cm < 5`.
  3. Wet branch when `temp_c > 0.5` or (`temp_c >= -0.5` and `humidity > 80`): `Spring slush` if `cloud_cover < 30` and `temp_c > 0`, otherwise `Wet snow`.
  4. `temp_c <= -5` and `snow_24h_cm >= 15`: `Dry champagne powder!` if density `< 0.08`, `Wind-drifted powder` if `wind_kph > 30`, otherwise `Powder`.
  5. `wind_kph > 35` -> `Wind slab`.
  6. `temp_c <= 0`: `Fresh, firm snow` if `snow_24h_cm >= 8`, otherwise `Hard-packed snow`.
  7. Fallback: `Unstable conditions`.
- Condition suffix override: `heavy snow` -> `Powder`; `moderate snow` -> `<status> with powder`; `light snow` -> `<status> with light powder`; case-insensitive substring match.
- Forecast assembly parity:
  - Current day uses current temp, today's min/max, current humidity/wind/cloud/condition, and today's `totalsnow_cm`, `totalprecip_mm`, `daily_will_it_snow`.
  - Each forecast day uses `avgtemp_c`, min/max, `avghumidity`, `maxwind_kph`, fixed `cloud_cover=50`, and previous day's `maxtemp_c` (fallback to current day `avgtemp_c`; first day `prev_day_max_temp=0`).
  - `snow_forecast` entries keep upstream ISO date plus `snow_state`.
- Python golden tests: all 13 parametrized cases in `tests/test_snow_state.py` plus 5 intensity cases.

### Elevation and IP geolocation

These currently live in shared services and are called only by the Flask UI. They belong to the Python backend logic; decide the v3 API surface during the OpenAPI contract step.

- Elevation:
  - Cache key `elevation:<lat>:<lon>`, TTL `86400`; cached values are read as float.
  - GET `https://api.open-meteo.com/v1/elevation?latitude=<lat>&longitude=<lon>`, timeout `3s`, no retries.
  - Only HTTP `200` with a non-empty `elevation` list is cached; any failure returns `0.0` and logs a warning.
  - UI lapse correction: base station altitude `200m`; if elevation exceeds it, subtract `(elevation - 200) / 100 * 0.65` from current `temp_c`.
- IP geolocation:
  - No IP, `127.0.0.1`, or `localhost` returns `"London"` without network calls.
  - Comma-separated forwarded IPs use the first trimmed address.
  - Try `http://ip-api.com/json/<ip>` with `3s` timeout: require `200` and `status == "success"`; provider is lowercased `org + " " + as`; if it contains `google`, `render`, or `amazon`, return `"Robot-Datacenter"`; otherwise return `"lat,lon"` string.
  - Fallback `https://ipinfo.io/<ip>/json` with `3s` timeout: require `200`; check lowercase `org` for the same datacenter keywords; parse `loc` (`lat,lon`) into coordinates.
  - Any failure or missing data falls back to `"London"`.
- UI-only forecast shaping that needs a contract decision before future UI:
  - Hourly list: next 24 entries starting at location localtime hour; chance of precipitation is max of rain and snow chance; pressure converted from hPa to mmHg with `* 0.750062`; rounded temp/UV/pressure.
  - Daily list: date formatted `%d.%m.%Y`; average temp rounded to 2 decimals; precipitation and chance of precipitation max; gust fallback `maxwind_kph * 1.2`; snow state per day.

### Redis cache

- Default TTL `REDIS_TTL=300` seconds; elevation TTL `86400` seconds.
- JSON encode/decode values; cache keys: `weather:<normalized city>`, `elevation:<lat>:<lon>`.
- Cache failures are fail-open: log a warning and behave as a cache miss/skip write. Never fail a request because Redis is unavailable.
- Async close on shutdown; Go should close Redis during graceful shutdown after HTTP server stops.

### Rate limiting

- Python limits `/api/v2/weather` to `25/minute` per remote IP; `/api/v2/health` is exempt. Flask v1 `/api/weather` similarly uses `25 per minute` with memory storage.
- Go v3 must define client IP handling (`RemoteAddr`, trusted proxy headers such as `X-Forwarded-For`), rate limit storage, `429` response shape, and headers. Health/readiness endpoints stay exempt.
- Redis-backed distributed limiting is the likely path because v3 already owns Redis; confirm in the rate-limit step.

### PostgreSQL and request history

- Existing table `weather_requests`:
  - `id` integer primary key.
  - `city` varchar(100) not null.
  - `source` varchar(10) not null; Python values are `api-v2`, `api`, `web`; v3 should use `api-v3`.
  - `temp_c` float nullable.
  - `condition` varchar(100) nullable.
  - `success` integer not null, default `1`.
  - `error_message` varchar(255) nullable.
  - `created_at` timestamp not null, naive UTC.
  - `coordinates` varchar(50) nullable exists in Alembic migration `95c3f79fdbcb`; Python ORM model does not map it yet. Decide whether Go writes it for coordinate queries.
- Python v2 writes one row per successful or upstream-failed weather request, with rounded temp (2 decimals) and condition text on success; validation errors from FastAPI v2 are not logged. Flask v1/web log validation failures too.
- Decide v3 policy for validation errors and for database write failure in request path; preserve one consistent request-history behavior and test it.
- Pool behavior in Python: `pool_size=10`, `max_overflow=20` (up to 30 connections); lazy engine creation. Go should configure pgxpool limits from config or documented defaults.
- Migrations: Alembic owns the existing schema today. Do not add a second migration tool on the same schema without a decision.

### Background tasks and scheduler

- `dbclear.clear` deletes rows where `created_at < UTC now - 1 calendar month` (`relativedelta(months=1)` semantics, naive UTC timestamp), commits, logs deleted count; on error rolls back and logs exception; closes session.
- Scheduler runs the cleanup job every `7 days` (`interval`, `days=7`), with one leader. Python uses an exclusive `/tmp/dbclear_scheduler.lock` file, which does not coordinate across containers with separate `/tmp`; Go should use a leader mechanism that works for the deployment model (for example PostgreSQL advisory lock) or explicitly run one scheduler instance.
- Background scheduler must start during `app.Run` startup and stop cleanly on context cancellation before PostgreSQL/Redis pools close.
- Add tests for cutoff boundary, rollback/error path, leadership contention, and graceful scheduler stop. Prefer PostgreSQL integration tests for deletion and lock behavior.

### Out-of-scope Python behavior

Do not port unless the product scope changes later:

- Flask templates, CSS, JS, i18n, charts, favorites UI, accessibility markup, avatar, and `index` route rendering.
- User-agent monitor/bot bypasses, session API key input, form handling, CSP/Talisman, and Flask Swagger UI.
- CLI entry point, banner, terminal colors, and printer selection.
- Python v1 endpoints `/`, `/api/weather`, `/api/apispec.json`, and `/api/ping`; Go provides `/healthz` and `/readyz` instead.

### Current checks

- `gofmt -l cmd internal` is clean.
- `go build ./...` passes.
- `go vet ./...` passes.
- `golangci-lint run ./...` reports `0 issues`.
- `go test -race -count=1 ./...` passes; unit coverage is `100.0%` for `internal/config` and `internal/httpapi`.
- `go test -race -count=1 -tags=integration ./...` passes; `internal/app` integration coverage is `73.7%`.
- `pre-commit run check-yaml` and `pre-commit run markdownlint-cli2` pass; standalone `markdownlint-cli2` binary is not installed.
- Manual service check serves `/healthz` on port `8003`; `SIGINT` triggers graceful shutdown logs and exit code `0`.

## Next step: Step 2 — error model and middleware

Goal: establish one request lifecycle and error contract before adding business endpoints.

- Define the JSON error envelope and status mapping used by handlers and middleware.
- Add Gin middleware for request ID generation and propagation, structured access logging through `slog`, panic recovery returning the JSON error envelope, and explicit handling of unknown routes.
- Add an operational `GET /readyz` endpoint at the root alongside `/healthz`.
- Add unit tests in `internal/httpapi` and extend the `//go:build integration` tests where the full server lifecycle matters.
- Keep middleware unexported unless another package needs it.

Acceptance:

- `gofmt`, `go vet ./...`, `go test -race ./...`, integration tests, and `golangci-lint run ./...` pass.
- Update `_CONTEXT.md` and `CHANGELOG.md` after Step 2 is complete.

## Remaining work for full Python backend parity

Ordered after Step 2:

1. **Config extension**: add WeatherAPI key, database URL, Redis URL/TTL, upstream timeouts/pool limits as needed; tests for defaults, validation, and URL normalization.
2. **OpenAPI and DTO contract**: `api/openapi/v3.yaml`, typed request/query/response/error models, city validation, attribution, forecast fields, and decisions on elevation/lapse correction, IP default city, and hourly/daily fields.
3. **Snow domain**: pure Go `snow` package with golden tests against Python; forecast assembly helpers and missing-forecast behavior.
4. **WeatherAPI client**: HTTP client with 5s timeout, 3-attempt exponential retry (0.2s–2.0s), exact status/content-type/JSON/network error mapping, and `httptest` coverage.
5. **Redis cache**: fail-open JSON cache with `weather:` and `elevation:` keys, default/TTL behavior, warning logs, and graceful close.
6. **Elevation and IP geolocation**: Open-Meteo elevation with cache/fallback; ip-api then ipinfo fallback chain with datacenter detection and `"London"` default; tests for every fallback path.
7. **Rate limiting**: 25/minute per client IP on weather, exempt health/readiness, trusted proxy handling, `429` envelope, and tests.
8. **PostgreSQL and request history**: pgxpool setup, `weather_requests` writes for success/error, schema/migration ownership decision, integration tests, and `/readyz` DB check.
9. **Background tasks**: weekly cleanup older than one calendar month, leader coordination, startup/shutdown lifecycle, rollback/error logging, and tests.
10. **Delivery**: integration/e2e tests, Docker and Compose service on `8003`, health checks, CI updates, local/deployment docs, and production cutover plan.

## Decisions

- Go API v3 is an independent API under `/api/v3`; Python v1/v2 code stays in place until a separate cutover decision.
- No UI in Go API v3. A future UI can be attached later and calls the Go API; it is not a priority.
- Background tasks and the scheduler are required. CLI is explicitly out of scope.
- Operational endpoints such as `/healthz` and `/readyz` live at the root. Business API endpoints live under `/api/v3`.
- Keep the Go module at the repository root. Go code lives in `cmd/` and `internal/`; Python code under `src/weatherender/` stays untouched.
- Unit tests live next to code as `*_test.go` with `package <name>_test`. Do not use a Python-style `tests/` directory for Go unit tests.
- Integration tests use `//go:build integration`: adapter tests next to adapter packages, end-to-end tests in a separate Go-only `integration/` package. Do not mix them with Python tests in root `tests/`.
- Use Gin for HTTP and pgx v5 for PostgreSQL. Prefer the standard library elsewhere.
- Keep configuration explicit: defaults in code, env overrides, validation at startup, errors returned to `main`.
- Keep `GO_REST_PORT` as the address variable to match the existing `.env.example`.
- Use `slog` for logging with key-value fields and JSON output. Do not use `fmt.Println` for service logs.
- Environment variables are loaded by the runtime environment (shell, IDE, Compose, platform), not by the Go application.
- Code must follow `AGENTS.md`: no package-level mutable state, no `init()` logic, wrapped errors, consumer-side interfaces, context first, doc comments on exported identifiers.

## Open questions

- Who owns the database schema? If tables are shared with Python, Alembic stays the owner. If v3 owns its schema, use a separate Go migration tool (for example goose). Never run two migration tools on the same schema.
- Should API v3 expose elevation and lapse-corrected temperature, hourly/daily forecast shaping, and automatic IP city detection in the weather response, or keep those as future UI concerns?
- Should missing `WEATHER_API_KEY` fail startup or return `upstream_error` per request like Python? Decide before the config contract is frozen.
- Should a PostgreSQL write failure for request history fail the weather request (current Python behavior) or degrade with a warning log?
- What leader mechanism should the background scheduler use in containers: PostgreSQL advisory lock or one explicitly designated scheduler instance?
- Rate limit storage and client IP policy: Redis vs in-memory, trusted proxy headers.
- Use `oapi-codegen` strict server with Gin or hand-written thin handlers with generated types?
- For integration tests, reuse Compose PostgreSQL/Redis services or use `testcontainers-go`?

## Session log

- 2026-12-31: Started Step 1. Created the Go layout, installed Gin, implemented and tested `internal/config`, updated `.env.example` and `CHANGELOG.md`, reviewed config tests, and saved this context.
- 2027-01-01: Completed Step 1. Added the router, `/healthz`, application lifecycle, thin entry point, unit and integration tests, direct Gin dependency, Go CI job, documentation updates, and changelog entry. Verified formatting, build, vet, unit and integration tests, coverage, golangci-lint, and local `/healthz` behavior.
- 2027-01-01: Expanded this context with the full Python-to-Go API v3 parity inventory: scope decisions (independent API, no UI, CLI excluded, background tasks required), WeatherAPI/elevation/geolocation behavior, snow rules, cache, rate limiting, PostgreSQL history, scheduler, module disposition, and ordered remaining work.
