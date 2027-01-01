# Troubleshooting

## Local development

### `docker compose up` fails / containers exit immediately

- Check that ports 5001, 8001, 8003, 5432, 6379, 5433 are free.
- Make sure `.env` exists and contains at least `WEATHER_API_KEY` and `SECRET_KEY`.
- Run `docker compose logs` to see the exact error.

### Alembic / database errors

```bash
docker compose up -d weather_db
docker compose run --rm cli alembic upgrade head
```

If the test database is involved, also start `weather_test_db` (port 5433).

`ModuleNotFoundError: weatherender`

You are probably running outside the package context. Prefer:

```bash
docker compose run --rm cli weatherender
# or
pip install -e .
weatherender
```

### Redis connection refused

The app continues to work (graceful fallback). To fix Redis:

```bash
docker compose up -d cache
```

### Go API v3 exits with `listen :8003: address already in use`

Something else is bound to port `8003`. Stop it or choose another port:

```bash
GO_REST_PORT=:8004 go run ./cmd/weatherender-api
curl http://localhost:8004/healthz
```

### Go API v3 `/healthz` fails or returns 404

- Start the service with `go run ./cmd/weatherender-api`.
- The endpoint is `GET /healthz` at the root, not `/api/v3/healthz`. It is currently the only Go API v3 endpoint.
- Go does not read `.env` automatically. Export `GO_REST_PORT`, `LOG_LEVEL`, and any `HTTP_*` timeout overrides in the shell or set them in the IDE run configuration.

### Go integration tests do not run

`internal/app/app_integration_test.go` is hidden behind the `integration` build tag. Run it explicitly:

```bash
go test -race -count=1 -tags=integration ./...
```

---

## Production / Demo

### Cold starts (30–50 s)

Normal on Render free tier. A scheduled cron job requests `/api/ping` to help keep the service warm, but occasional spin-downs still occur.

### Database paused (Supabase)

Free-tier Supabase projects pause after 7 days of inactivity. Open a GitHub issue asking for a wake-up.

### 429 Too Many Requests

You hit the rate limit (25 requests/minute on the weather endpoints). Wait a minute or reduce concurrency.

### `/health` or `/api/v2/health` returns 503

Database connectivity problem. Check `DATABASE_URL` (must use Supabase **Session pooler**, not Direct or Transaction pooler).

### Migrations not applied after deploy

Render free tier does not support Pre-Deploy Commands. Run migrations manually:

```bash
DATABASE_URL="<supabase-session-pooler-url>" alembic upgrade head
```

---

## CLI

### CLI requires DATABASE_URL even for a simple query

Yes — every run logs a `WeatherRequest` row (success or failure). Provide a reachable PostgreSQL instance.

### Report file not appearing

Inside Docker the report is written to `src/weatherender/CLI/weather_report.txt`. Make sure the volume mount is present (`./src:/app/src`).

---

## Still stuck?

1. Check required programs and dependencies and the main README
2. Search existing Issues
3. Open a new issue or contact the maintainer (see SUPPORT.md)

---
