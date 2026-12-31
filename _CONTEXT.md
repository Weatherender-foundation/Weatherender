# Project Context: Weatherender Go API v3

Updated: 2026-12-31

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

- Created the Go module layout for the first step:
  - `cmd/weatherender-api/main.go` contains only `package main`.
  - `internal/app/app.go` is empty.
  - `internal/httpapi/router.go` is empty.
- Implemented `internal/config/config.go` with environment loading, defaults, and validation.
- Added table-driven tests in `internal/config/config_test.go`.
- Updated `.env.example` with all HTTP timeout variables.
- Added a `2026-12-31` changelog entry in `CHANGELOG.md`.
- Installed Gin (`github.com/gin-gonic/gin v1.13.0`) in `go.mod` and `go.sum`.
- Removed the old placeholder `cmd/main.go` (`package cmd`, no entry point).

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
- Gin imports are still marked indirect in `go.mod` because no code imports Gin yet. Do not run `go mod tidy` until `router.go` imports it, otherwise Gin will be removed.

### `.env` handling

Go does not load `.env` files automatically. `os.Getenv` only sees the process environment. For local runs, load `.env` through the shell, IDE run configuration, or Docker Compose. Tests isolate environment changes with `t.Setenv` and must not depend on a real `.env` file.

### Current checks

- `gofmt -w internal/config` is clean.
- `go vet ./internal/config/...` passes.
- `go test -race -count=1 ./internal/config/...` passes: defaults, full env overrides, case/whitespace handling for `LOG_LEVEL`, invalid durations (`10`, `0s`, `-1s`) for every timeout variable, and unknown log levels.
- `golangci-lint run ./internal/config/...` reports `0 issues`.
- `markdownlint-cli2` is not installed in the environment.
- Full `go test ./...` does not pass yet because `internal/app/app.go` and `internal/httpapi/router.go` are empty.

## Next step: finish Step 1

### `internal/httpapi/router.go`

- Create a router with `gin.New()`, not `gin.Default()`.
- Register `GET /healthz` returning status `200`, `Content-Type: application/json`, body `{"status":"ok"}`.
- Keep the handler and response struct unexported.
- Add `router_test.go` in `package httpapi_test` using `httptest.NewRequest`, `httptest.NewRecorder`, and `router.ServeHTTP`. Test `/healthz` and an unknown route (`404`). No real network or port binding in unit tests.
- Set Gin to test mode inside tests, not in production code.

### `internal/app/app.go`

- Implement `Run(ctx context.Context) error`.
- Load config, build a JSON `slog.Logger` at the configured level, set Gin mode (`debug` when log level is debug, otherwise `release`), build the router, and construct `http.Server` with all timeouts.
- Open the listener with `net.Listen` before starting `Serve` so bind errors return immediately.
- Run `Serve` in one goroutine owned by `Run`; send its result to a buffered channel.
- Wait for either the serve error or `ctx.Done()`.
- On cancellation, call `Shutdown` with a separate context and the configured shutdown timeout; call `Close` if shutdown fails.
- Wait for the serve goroutine. Treat `http.ErrServerClosed` as success after a normal shutdown.
- Log start, shutdown start, and successful stop. Return errors instead of logging and returning the same error.

### `cmd/weatherender-api/main.go`

- Create a context with `signal.NotifyContext` for `os.Interrupt` and `syscall.SIGTERM`.
- Keep `main` thin: call `run(ctx) error`, which calls `app.Run(ctx)`.
- Log a returned error once and exit with code `1`. Use `os.Exit` only in `main`.

### Acceptance for Step 1

- `gofmt`, `go vet ./...`, `go test -race ./...`, and `golangci-lint run ./...` pass.
- `go run ./cmd/weatherender-api` serves `/healthz` on port `8003`.
- `Ctrl-C` triggers a logged graceful shutdown and exit code `0`.
- Update `context.md` after Step 1 is complete.

## Roadmap after Step 1

1. Error model and middleware: JSON error envelope, custom recovery, request ID, access log, `/readyz`.
2. API contract: `api/openapi/v3.yaml`, `/api/v3/weather` stub, DTOs, status mapping.
3. Domain: `weather`, `snow` with golden tests against the Python implementation, `geolocation` fallback chain, WeatherAPI client.
4. Redis cache and rate limiting.
5. pgx pool, request history, and migrations.
6. Integration tests and delivery: Docker, Compose service on `8003`, CI job, docs.

## Decisions

- Keep the Go module at the repository root. Go code lives in `cmd/` and `internal/`; Python code under `src/weatherender/` stays untouched.
- Unit tests live next to code as `*_test.go` with `package <name>_test`. Do not use a Python-style `tests/` directory for Go unit tests.
- Integration tests will use `//go:build integration`: adapter tests next to adapter packages, end-to-end tests in a separate Go-only `integration/` package. Do not mix them with Python tests in root `tests/`.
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
