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

## Goal

Rewrite the entire Python API in Go including all business and internal logic without removing the Python code.

Build API v3 as a Go service with Gin and pgx, inside the existing repository and alongside the Python v1/v2 stack. Start with a working vertical slice, then add Redis, PostgreSQL, rate limiting, and other features. The default HTTP port is `8003`.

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

### `.env` handling

Go does not load `.env` files automatically. `os.Getenv` only sees the process environment. For local runs, load `.env` through the shell, IDE run configuration, or Docker Compose. Tests isolate environment changes with `t.Setenv` and must not depend on a real `.env` file.

### Current checks

- `gofmt -l cmd internal` is clean.
- `go build ./...` passes.
- `go vet ./...` passes.
- `golangci-lint run ./...` reports `0 issues`.
- `go test -race -count=1 ./...` passes; unit coverage is `100.0%` for `internal/config` and `internal/httpapi`.
- `go test -race -count=1 -tags=integration ./...` passes; `internal/app` integration coverage is `73.7%`.
- `markdownlint-cli2` is not installed in the environment.
- Manual `go run ./cmd/weatherender-api` serves `/healthz` on port `8003`; `Ctrl-C` triggers the graceful shutdown log and exit code `0`.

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

## Roadmap after Step 2

1. API contract: `api/openapi/v3.yaml`, `/api/v3/weather` stub, DTOs, status mapping.
2. Domain: `weather`, `snow` with golden tests against the Python implementation, `geolocation` fallback chain, WeatherAPI client.
3. Redis cache and rate limiting.
4. pgx pool, request history, and migrations.
5. Integration tests and delivery: Docker, Compose service on `8003`, and remaining delivery docs. The Go CI job is in place.

## Decisions

- Keep the Go module at the repository root. Go code lives in `cmd/` and `internal/`; Python code under `src/weatherender/` stays untouched.
- Unit tests live next to code as `*_test.go` with `package <name>_test`. Do not use a Python-style `tests/` directory for Go unit tests.
- Integration tests use `//go:build integration`: adapter tests next to adapter packages, end-to-end tests in a separate Go-only `integration/` package. Do not mix them with Python tests in root `tests/`.
- Operational endpoints such as `/healthz` and `/readyz` live at the root. Business API endpoints will live under `/api/v3`.
- Use Gin for HTTP and pgx v5 for PostgreSQL. Prefer the standard library elsewhere.
- Keep configuration explicit: defaults in code, env overrides, validation at startup, errors returned to `main`.
- Keep `GO_REST_PORT` as the address variable to match the existing `.env.example`.
- Use `slog` for logging with key-value fields and JSON output. Do not use `fmt.Println` for service logs.
- Environment variables are loaded by the runtime environment (shell, IDE, Compose, platform), not by the Go application.
- Code must follow `AGENTS.md`: no package-level mutable state, no `init()` logic, wrapped errors, consumer-side interfaces, context first, doc comments on exported identifiers.

## Open questions

- Does Go API v3 replace Python v2 or run alongside it?
- Does v3 write request history to PostgreSQL? If yes, to the existing table or a new schema?
- Who owns the database schema? If tables are shared with Python, Alembic stays the owner. If v3 owns its schema, use a separate Go migration tool (for example goose). Never run two migration tools on the same schema.
- Use `oapi-codegen` strict server with Gin or hand-written thin handlers with generated types?
- For integration tests, reuse Compose PostgreSQL/Redis services or use `testcontainers-go`?

## Session log

- 2026-12-31: Started Step 1. Created the Go layout, installed Gin, implemented and tested `internal/config`, updated `.env.example` and `CHANGELOG.md`, reviewed config tests, and saved this context.
- 2027-01-01: Completed Step 1. Added the router, `/healthz`, application lifecycle, thin entry point, unit and integration tests, direct Gin dependency, Go CI job, documentation updates, and changelog entry. Verified formatting, build, vet, unit and integration tests, coverage, golangci-lint, and local `/healthz` behavior.
