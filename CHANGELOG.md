# Changelog

All notable changes to **Weatherender** (formerly *Weather*), organized by date and grouped by theme. Reconstructed directly from `git log`.

## 2027-01-01 — Go API v3 Step 1, CI, and documentation

- Add the Go API v3 HTTP service entry point in `cmd/weatherender-api` with
  `internal/app`, JSON `slog` logging, configured server timeouts, and graceful
  shutdown on `SIGINT` and `SIGTERM`.
- Add `internal/httpapi` with `GET /healthz` returning `{"status":"ok"}` and
  unit tests for the health route and unknown routes.
- Add `//go:build integration` tests for server startup, health checks,
  graceful shutdown, and busy-port errors.
- Make Gin a direct dependency in `go.mod` and `go.sum`.
- Add the Go API CI job with formatting, build, vet, unit tests, integration
  tests, and golangci-lint v2.16.0. Gate Render deployment on both the Go and
  Python jobs.
- Update docs for Go API v3: local port `8003`, `/healthz`, Go checks, CI, and
  Go dependencies. Fix case-sensitive documentation links and changelog paths.
- Document the full Python-to-Go API v3 parity inventory in `_CONTEXT.md`,
  including WeatherAPI client behavior, snow rules, cache, rate limiting,
  request history, background cleanup, scope exclusions, and remaining work.
- Add missing type annotations to the `webapp-testing` skill scripts and examples.
- Add language tags to bare Markdown fenced code blocks and wrap inline HTML
  placeholders in code spans in skill docs and Android widget specs.
- Update the golangci-lint pre-commit hook to v2.16.0 for Go 1.27 support.
- Use `net.ListenConfig` in the Go API server so listener creation honors the
  run context and satisfies `noctx`.

## 2026-12-31 — Go API v3 setup and project documentation

- Add a Gin badge to the README technology stack.
- Add a project-specific `ACCESSIBILITY.md` covering the web interface, CLI,
  API documentation, testing, reporting, and contribution guidance.
- Link the accessibility policy from `README.md` and `SUPPORT.md`.
- Add the `internal/config` package for the Go API v3 service. It reads
  `GO_REST_PORT`, `LOG_LEVEL`, and all five HTTP timeouts from the environment,
  applies defaults, and validates durations and log level at startup.
- Add table-driven tests for defaults, environment overrides, and invalid input.
- Add root `context.md` with the Go API v3 workflow, current state, decisions,
  and next steps.
- Add a mandatory Go section to `AGENTS.md` covering package layout, interfaces,
  error handling, concurrency, resource management, code quality, and tests.
- Add Go verification commands (`gofmt`, `go vet`, `go test -race`) to the
  verification section.

## 2026-12-28 — Graphify repository map documentation

- Add a Graphify setup, update, and git-hook section to `README.md`.
- Add a mandatory Graphify-first code exploration rule to `AGENTS.md`.

## 2026-12-28 — Line-ending and binary file rules

- Add `.gitattributes` to normalize text files to LF and mark binary assets
  (images, fonts, PDFs, gzip archives) as non-text.

## 2026-12-27 — Language toggle

- Add an English/Russian toggle to the masthead that translates the dashboard,
  chart captions, unit controls, weather conditions, and snow statuses.
- Persist the selected language in `localStorage`, update the document `lang`
  attribute, and re-render unit controls and charts when the language changes.
- Translate favorite city labels while keeping the English city names used for
  weather searches.
- Refine the Russian copy for weather terms, conditions, snow statuses, and
  developer-facing actions so it reads naturally to native speakers.

## 2026-12-15 — Frontend refactor

- Rebuild the Flask weather dashboard with an Ocean Depths visual system,
  responsive instrument-style layout, accessible landmarks, and clearer
  current-condition and forecast hierarchy.
- Simplify unit switching to accessible metric and imperial states while
  preserving temperature and wind conversions.
- Place the Weatherender avatar in the left masthead brand block and keep
  the production frontend to a single Jinja template.
- Serve the avatar from local static assets so the CSP allows it to load.
- Expand the current-conditions panel with feels-like temperature, wind
  direction, gusts, cloud cover, visibility, and precipitation.
- Remove the hourly table's inner scroll area on desktop and align the
  forecast panels to a shared height.
- Add favorite-city quick searches and responsive temperature, pressure, and
  precipitation trend charts to the dashboard. Favorite selections submit
  directly, and an hourly humidity chart completes the trends panel.
- Move favorite-city quick searches into the current-conditions card beneath
  the snow condition row.
- Stretch the field-station card to match the current-conditions card height
  and distribute its content vertically.

## 2026-12-14 — Snowfall intensity labels

- Add current snowfall intensity to snow condition statuses: light snow adds "with light powder", moderate snow adds "with powder", and heavy snow reports "Powder".

## 2026-12-14 — Agent instructions

- Rewrite `AGENTS.md` around all local agent skills and remove the mandatory
  Spec-Kit workflow gate.

## 2026-12-13 — Web UI contact button

- Add a "Contact maintainer" button to the web UI footer that opens a pre-filled `mailto:` link to the lead maintainer.
- Place the button above the license and trademark notice in the footer.
- Rename the web favicon asset to `favicon.png` so the template reference resolves instead of returning 404.
- Serve the API `/favicon.ico` route from the shared web favicon path instead of a missing image-relative file.
- Style the button with the existing gradient button treatment and make it full-width on narrow screens.
- Cover the new footer link in the index route tests.

## 2026-11-26 — Documentation and lint tooling

- Add the GitHub Wiki to the README documentation index.
- Configure Markdown linting, run it across the project, and update the pre-commit configuration.
- Update pyproject.toml to include the new Markdown linting configuration and remove the unused `mypy` section.

## 2026-10-22-2 - Android Weather Widgets: Current, Forecast & Configuration

- **Current Weather Widget (Glance)**: Fully implemented `CurrentWeatherWidget` with gradient background, hero temperature (°C), condition text, UV index, humidity, pressure (mmHg, converted from mb × 0.750062), snow status, loading/error/stale states.
- **3-Day Forecast Widget (Glance)**: Fully implemented `ForecastWeatherWidget` with 3 day cards showing date (DD.MM.YYYY), average temperature (°C), precipitation (mm), precipitation chance (%), UV index, wind (km/h), gusts (km/h with fallback maxwind × 1.2), and snow state.
- **Widget Configuration Activity**: Implemented `WidgetConfigActivity` with 100% Compose UI — TextField for city input (1-100 chars, non-blank validation), Save button, error display. On save: updates DataStore `city_<appWidgetId>`, enqueues `WeatherRefreshWorker` for immediate refresh, sets `RESULT_OK`, finishes activity.
- **Unit Tests**: Added `CurrentWeatherWidgetTest`, `ForecastWeatherWidgetTest`, and `WidgetConfigScreenTest` covering theme mapping, pressure conversion, gusts fallback logic, date formatting, city validation, and save flow.
- **Build Verification**: Both `./gradlew :app:assembleDebug` and `./gradlew :app:testDebugUnitTest` pass cleanly.

> Note: the repository's earliest history (24–30 June) contains a run of commits literally named `v1.0.0` through `v4.2.4` — an early, pre-conventional-commits naming habit rather than meaningful version releases. They're omitted below in favor of the descriptive commit messages from the same period, once a proper (`feat:`/`fix:`/`docs:`) commit style was adopted.

## 2026-10-22-1 - Android weather icon URL utility

- Expose weather UI formatting and URL-normalization helpers as public top-level functions.
- Ensure weather background gradients always contain at least two color stops and use canvas-relative endpoints to avoid native shader crashes.
- Remove the uncaught-exception handler that suppressed fatal crashes and left the activity unresponsive.
- Show current wind speed with the selected unit and remove unused UI parameters.
- Use non-null current temperature values directly.
- Trigger the initial weather fetch from the main screen and report fetch failures in a clear error state with diagnostic logging.
- Include exception details in fetch errors and execute synchronous OkHttp requests on the IO dispatcher.
- Normalize protocol-relative weather icon URLs and show a fallback icon when image loading fails.
- Guard weather temperature, pressure, and UV display values against non-finite floats.
- Use safe defaults for nullable current and hourly weather values so the Android debug build compiles.

## 2026-10-21 - Initial Android Glance Widget implementation

- Android Architecture: Reorganized base source structure from `src/test/` to `src/main/` under a flat package structure (`com.weatherender.widget.{ui,data}`).
- Data Layer:
  - Implemented DTO models (`WeatherApiDto`) for `/api/v2/weather` and OkHttp network client (`ApiClient`).
  - Integrated raw JSON file caching (`JsonFileCache`) and DataStore preferences (`Preferences`).
  - Added background update components using WorkManager (`WeatherRefreshWorker` and `WorkScheduler`).
- UI Layer:
  - Created `MainActivity`, `WidgetConfigActivity`, and foundational `WeatherTheme`.
  - Added Glance widget receivers (`CurrentWeatherWidgetReceiver` and `ForecastWeatherWidgetReceiver`).
- Build: Verified project build integrity; app compiles successfully (`./gradlew :app:assembleDebug`).

## 2026-10-19 — Spec refinement and delivery planning

- Refined the feature specification to better define scope, expected behavior, and user-facing outcomes.
- Clarified acceptance criteria and edge-case handling to reduce ambiguity before implementation work continues.
- Documented the implementation path and task breakdown needed to validate the feature with a clear delivery plan.
- Aligned the spec and work plan with the project standards for maintainable, testable, and well-scoped changes.

## 2026-10-18 — Specification and change framing

- Reviewed the current feature direction and narrowed the core requirements to the intended outcome.
- Added and improved specification detail to capture key behavior, constraints, and validation expectations.
- Structured the change plan around concrete milestones and dependency-aware task tracking.
- Prepared the project for implementation by formalizing the scope and required work items.

## 2026-10-15 — Test warning and cache permission fixes

- Filtered SlowAPI 0.1.10's targeted Python 3.14 deprecation warning until upstream replaces its deprecated asyncio API.
- Run Docker-based tests as the invoking host user to prevent root-owned pytest cache files in the mounted workspace.

## 2026-10-14 — Website copyright and licensing footer

- Added a responsive footer to the weather dashboard with project attribution, maintainer credit, and links to the license and trademark terms.
- Added matching attribution metadata to successful synchronous and asynchronous weather API responses.

## 2026-10-14 — Commit message hook setup documentation

- Documented installing the `commit-msg` pre-commit hook so Conventional Commit validation runs on local commits.

## 2026-10-13 — Aider and specialized agent configuration

- Added an Aider configuration with the model and repository guidance files to load.
- Added specialized agent configurations to support the project's Spec-Kit workflows.

## 2026-10-12 — Refactor relative imports to absolute imports

- Converted relative imports with dot syntax (`from . import ...`) to absolute imports across `API/main.py` and `WEB/app.py` in accordance with repository standards.

## 2026-10-11 — Cron-job keep-alive documentation

- Replaced current UptimeRobot references with an external scheduled cron job that requests `/api/ping` every 10 minutes.

## 2026-10-11 — Fix API worker crashes

- Kept gevent monkey-patching out of Flask app imports so `a2wsgi`'s `ThreadPoolExecutor` retains standard-library threading and queue behavior.
- Moved Gunicorn's gevent patch bootstrap ahead of application imports, preventing SSL recursion and `RecursionError` in outbound index-route requests.
- Included exception tracebacks in structured JSON logs so worker failures retain actionable diagnostics.
- Added regression coverage and documented the WSGI/gevent queue compatibility requirement.

## 2026-10-05 — License metadata and GitHub detection fix

- Corrected the citation metadata to point to the GNU Affero General Public License v3.0 URL instead of the Apache 2.0 license page.
- Made the GNU AGPL heading the exact first line of the `LICENSE` file.
- Removed the project-specific preamble so GitHub can identify the standard GNU AGPL v3 license text.
- Restored the canonical section 0 numbering in the GNU AGPL text.

## 2026-10-04 — CLI startup and city prompt, switch to AGPL 3.0

- Added a stylized ASCII Weatherender banner to CLI startup using the `art` dependency.
- Changed the CLI to prompt for a city instead of deriving it from the user's IP address; blank or overlong entries are rejected and prompted again.
- Documented the banner in the README and architecture guide, and listed `art` in the third-party dependency notice.
- Switched the project license from Apache 2.0 to the GNU Affero General Public License v3.0 and updated the project documentation to match.

## 2026-10-01 — Copilot contribution instructions

- Added repository-specific Copilot instructions for code quality, tests, documentation and changelog maintenance, secret handling, branch workflow, and Conventional Commits.
- Added the `check-styles` keyword to run Ruff across the Python project.

## 2026-09-30 — Weather provider retries and error responses

- Fixed sync and async WeatherAPI requests to retry transient network failures and upstream `5xx` responses up to three times with exponential backoff.
- Kept `404` for cities the provider cannot find; upstream failures now return `502 Bad Gateway` from both weather endpoints.
- Added regression tests for retries and error-status mapping, and updated the API reference and Flask OpenAPI response documentation.
- Updated async-service coverage to verify three retries and the final `upstream_unavailable` result for persistent HTTP `5xx` responses.
- Updated k6 load, stress, and spike tests to treat weather-endpoint `429` responses as expected, without increasing application rate limits.

## 2026-09-12 — PyPI packaging fix, lazy DB engine init & automated releases

- **Root-caused and fixed a completely broken `pip install weatherender`.** The `2.0.0` distribution published to PyPI on Sep 2 was built from a stale pre-`src`-layout snapshot — `weatherender.CLI.main:cli` entry point pointed at a function that never existed, and the `weatherender` package itself wasn't even included in the wheel/sdist (`pyproject.toml`'s `packages.find` was scoped to `where = ["."]`/`include = ["API*", "CLI*", "WEB*"]` instead of `where = ["src"]`). The repo's own `pyproject.toml` was fixed the next day (Sep 3) but the broken version was never re-published under a new number. `2.0.1` is the first PyPI release built from the actual current `src/weatherender/` layout.
- Fixed a second, previously-masked bug surfaced while verifying the above: `models.py` and `API/async_db.py` both called `create_engine()`/`create_async_engine()` at **module import time**, unconditionally requiring a valid `DATABASE_URL`. This meant `import weatherender` itself — not just running it — failed hard with `sqlalchemy.exc.ArgumentError: Expected string or URL object, got None` in any environment without a configured database (e.g. a bare `pip install` sanity check, or third-party tooling importing the package). Both engines are now built lazily on first actual use (`get_engine()`, `SessionLocal()`, `AsyncSessionLocal()`), with the SQLAlchemy engine/session objects behaving identically to callers and test mocks (`@patch("...SessionLocal")` sites untouched). Verified `import weatherender.CLI.main` succeeds with zero environment variables set.
- Corrected README's CLI install section: it previously implied only `WEATHER_API_KEY` was required at minimum, when `Main.run()` actually also requires `SECRET_KEY` (checked by `Config.validate()`) and a reachable `DATABASE_URL` (every CLI run logs a `WeatherRequest` row, success or failure). Now explicitly lists all three and clarifies that importing the package alone requires none of them.
- Added `.github/workflows/publish-pypi.yml`: runs the existing Docker-based test suite, then publishes to PyPI via **Trusted Publishing (OIDC)** on any `v*.*.*` tag push — no long-lived API token stored anywhere. Includes a tag/`pyproject.toml` version-match check and a post-build sanity import of the installed wheel before publishing.
- Add new tests for: api-cache, api-routes, db, dbclear, routes, scheduler and services

## 2026-09-10 — Code linting, test suite resilience & UX styling

- Integrated `Ruff` as the primary project-wide formatter and linter, automating strict code formatting on save.
- Refactored `datetime` handling across CLI and API services to adopt modern Python 3.13 standards, replacing deprecated `Optional` typings with `X | None` union operators and upgrading timezone handling to native `datetime.UTC`.
- Fixed test configuration and suite errors in `test_cli.py`, restoring full stability to all 119 tests with 100% execution pass rate.
- Restored missing `logger` instance in `logging_config.py` initialization to prevent runtime `ImportError` on test setups.
- Resolved type validation errors for environment configuration defaults, strictly enforcing `str` schemas inside `os.getenv` for Redis TTL parameters.
- Realigned `index.html` structure and layout for mobile responsiveness, placing the main action button correctly underneath the "weatherender forecast" header element.

## 2026-09-07 - CLI report saving & print handling

- Fixed CLI weather report saving: when user answers "yes" to print, the report is now correctly written to `src/weatherender/CLI/weather_report.txt`.
- Made the save path reliable inside Docker (`Path(__file__)` + volume mount `./src:/app/src`).
- Added graceful fallback when no printer is available (common in Docker on macOS): the file is still saved and the path is shown to the user.
- Improved `print_file()` to try system default printer / first available printer, then fall back to manual open instruction.
- Fixed `docker-compose.yml` indentation and added source volume for the `cli` service so the report file updates on the host.

## 2026-09-03 — src layout, PyPI package, GHCR image

- Packaged the project as an installable Python distribution (`pyproject.toml`, name `weatherender==2.0.0`) with a `src/weatherender/` layout. Console script: `weatherender` → `weatherender.CLI.main:main`.
- Published to PyPI: `pip install weatherender`.
- Published the API image to GitHub Container Registry: `ghcr.io/weatherender-foundation/weatherender-api` (`latest` + commit SHA), via `.github/workflows/publish-github.yml`.
- Moved the repository under the `Weatherender-foundation` GitHub organization.
- Unified local ports with CI: Flask **5001**, FastAPI **8001**, Postgres **5432**, Redis **6379**, test DB host port **5433**.
- Fixed Docker `CMD` module paths after the src-layout move:
  - `gunicorn weatherender.WEB.app:app`
  - `uvicorn weatherender.API.main:app`
  - `python -m weatherender.CLI.main`
- Fixed CI pytest volume mount (`${{ github.workspace }}:/app`) so `tests/` is visible inside the CLI container.
- Updated README, API, architecture, and deployment docs to match the packaged layout, GHCR image, and organization URLs.

## 2026-08-31 — Fixed retry decorator ordering & test isolation for rate limiter

- Fixed a decorator-ordering bug in `API/main.py`: `@retry(...)` (tenacity) was placed *outside* `@app.get(...)`, so FastAPI registered the pre-retry function in its route table — the retry logic was present in the code but never actually executed on real requests. Moved `@retry` to the innermost position (closest to `async def`, below `@limiter.limit`), matching the project's existing decorator-ordering convention for `@pytest.mark.asyncio`/`@patch`.
- Added `test_get_weather_v2_retries_on_transient_error` (`tests/test_api_routes.py`): mocks `AsyncWeatherService.get_weather_async` with a `side_effect` list (`httpx.RequestError` on the first call, a successful response on the second), confirming the endpoint still returns `200` after a transient upstream failure.
- Found and fixed test isolation bug surfaced by the new test: `slowapi`'s `Limiter` keeps real, process-wide in-memory state, so earlier tests hitting `/api/v2/weather` were exhausting the 25/minute quota before the retry test ran, causing an unrelated `429` failure. Added `reset_limiter` (`conftest.py`, `autouse=True`), resetting the limiter's storage before and after every test.
- Fixed both `reset_limiter` and the pre-existing `reset_cache_client` fixture: they were `async def` but declared with `@pytest.fixture` instead of `@pytest_asyncio.fixture`. This went unnoticed under `asyncio_mode = auto`, but broke essentially the entire test suite (119 tests, including fully synchronous ones) once `pytest.ini` was corrected to declare `asyncio_mode = strict` under a single valid `[pytest]` section (a duplicate, non-functional `[tool:pytest]` section — which `pytest.ini` never reads — was also removed).

## 2026-08-27 – Production Release v2.0.0 & FastAPI Migration

- **Added**: Hybrid Pydantic v2 response schemas (`SnowState`, `SnowForecast`, `WeatherResponseV2`) and implemented the `get_snow_state` core algorithm for winter sports condition analysis.
- **Added**: Full asynchronous API routing and integration with automated CI/CD deployment pipelines on Render.
- **Refactored**: Cleaned up the codebase to ensure robust exception handling, strict payload validation, and passing test suites (`pytest`).
- **Updated**: Added dynamic release badges and project documentation to match production standards.

### 2026-08-27 - Pydantic v2 Response Model for API v2

- Added hybrid Pydantic v2 response schemas (`SnowState`, `SnowForecast`, `WeatherResponseV2`) in `API/pydantic_schemas.py`.
- Applied `response_model=WeatherResponseV2` to `/api/v2/weather` route with safety defaults (`Field(default_factory=dict)`) for passthrough fields.
- Validates derived snow attributes (`snow_state` and `snow_forecast`) while safely passing external WeatherAPI fields (`location`, `current`, `forecast`).
- Generated complete `200 OK` response schemas in Swagger UI / OpenAPI documentation.
- All test suites passing (`tests/test_api_routes.py`: 10/10 green).

## 2026-08-26 — FastAPI v2 Rate Limiting and Route Test Suite Cleanup

- Added: Integrated `slowapi` rate limiter into `API/main.py`, restricting `GET /api/v2/weather` requests to **25 per minute** per process/IP to match Flask v1 safety boundaries.
- Added: Implemented `test_get_weather_v2_rate_limit` in `tests/test_api_routes.py` to verify asynchronous HTTP 429 response enforcement when threshold is exceeded.
- Refactored: Cleaned up `tests/test_api_routes.py` by removing redundant v2 health-check and 404 test duplicates, relocating edge-case tests inside `TestApiRoutes`, and fixing import aliases.
- Updated: Documented FastAPI rate limiting parameters and 429 response status codes in `docs/API.md`.

## 2026-08-26 — Async test suite and Mocking refactor for Weatherender

- Added: Comprehensive asynchronous unit and integration tests (`test_api_cache.py`, `test_api_services.py`) covering Redis caching operations and `httpx`-based asynchronous weather service endpoints.
- Refactored: Integrated **`respx`** for intercepting and mocking `httpx` requests in async services, matching the production-grade architecture of the FastAPI / Flask single-image deployment.
- Improved: Replaced legacy/synchronous mock definitions in service tests with fully compliant `AsyncMock` and parametrized test cases, pushing test coverage to **89%** across **120** passing test scenarios.

## 2026-08-26 — Async v2 load testing, pool starvation fix, WSGI adapter switch

- Added `load_tests/smoke_v2.js`, `load_tests/load_v2.js` (Render), and `load_tests/stress_v2.js`, `load_tests/spike_v2.js` (local) — k6 coverage for `/api/v2/*`, mirroring the existing v1 scripts' structure and stage timings (`health` + `weather` groups; no `ping`-equivalent exists for the async stack).
- Fixed `load_tests/load.js`: it was targeting `localhost:5001` instead of the live Render deployment, contradicting the documented strategy in `PERFORMANCE.md` — found while preparing the v2 k6 scripts.
- Found and partially fixed a real performance bug: `API/async_db.py`'s `create_async_engine` had no explicit `pool_size`/`max_overflow`, defaulting to SQLAlchemy's `5`/`10` — half the sync engine's configured `10`/`20` (`models.py`) — under equal or higher test concurrency. Matching the sync engine's pool settings cut spike-test max latency from 4.17s to 56.89ms (~73x) and modestly improved spike/stress error rates; load-test error rate on Render did not improve and needs repeat runs to rule out host-side noise before further conclusions. Full before/after data and remaining hypotheses (`httpx.AsyncClient` limits, Render variance) documented in `docs/PERFORMANCE.md`.
- Made `API/main.py`'s `httpx.AsyncClient` connection limits explicit (`max_connections=100, max_keepalive_connections=20`) to rule out the shared HTTP client as a contributing factor to the residual v2 error-rate gap — values match httpx's own defaults, so no behavior change is expected, but the limits are now documented in code rather than implicit.
- Switched `API/main.py`'s WSGI adapter from `fastapi.middleware.wsgi.WSGIMiddleware` to `a2wsgi.WSGIMiddleware` — a preference for a more actively maintained standalone package over FastAPI's own (increasingly deprecated) built-in WSGI bridge. Already present in `requirements.txt`.
- Updated `docs/PERFORMANCE.md` with a full "Async API v2 Testing" section: initial v1-vs-v2 comparison, root cause analysis, before/after pool-fix data, and an updated summary table covering both stacks.

## 2026-08-25 — Pydantic v2 validation for `/api/v2/weather` & Docker fix

- Added: `API/schemas.py` with a `WeatherQueryParams` Pydantic v2 model, replacing the bare `city: str = Query(...)` parameter with `Annotated[WeatherQueryParams, Query()]` — enforces `city` length (1–100 chars) via `Field(...)` plus a `field_validator` rejecting blank/whitespace-only input (stripped and re-validated).
- Added: test coverage in `tests/test_api_routes.py` for the new validation branches — blank city, whitespace-only city, and city over 100 characters (all `422`), alongside the pre-existing missing-city case.
- Fixed: `WEB/Dockerfile` was missing `COPY snow.py /app` after the earlier `get_snow_state` extraction refactor — caused gunicorn workers in the `web` container to crash with `ModuleNotFoundError` on `from snow import get_snow_state`. Verified both `web` and `api` containers start clean after the fix.
- Fixed: `API/main.py`'s `/favicon.ico` route referenced `WEB/static/images/favicon.ico` despite `API/Dockerfile` copying files flat — adjusted the `COPY` to bring the favicon into the flat `API/` image layout (also fixed a `.png`/`.ico` extension mismatch along the way).

## 2026-08-24 — `API/` test suite

- Added `tests/test_api_routes.py`: async test suite for `API/` using `httpx.AsyncClient` + `ASGITransport` + `pytest-asyncio` (explicit `@pytest.mark.asyncio`, STRICT mode).
- Added `api_client` fixture in `conftest.py`, wrapping app startup/shutdown via `app.router.lifespan_context(app)` so `lifespan`-managed state (`app.state.http_client`) is available in tests.
- Covered: `/api/v2/health` (DB ok / DB error → 503), `/api/v2/weather` (success with snow_state/snow_forecast, city-not-found → 404, missing city → 422, empty-forecast edge case).
- Mocking pattern for async SQLAlchemy sessions: `AsyncSessionLocal` patched as a plain `MagicMock` with `__aenter__`/`__aexit__` manually wired to an `AsyncMock` session (since `AsyncSessionLocal()` itself isn't awaited — only entering the `async with` block is).
- Fixed: Resolved `AttributeError` caused by cross-module import singleton conflicts in `AsyncCacheService`. Swapped explicit event-loop initialization in `lifespan` for a thread-safe, lazy-loaded initialization pattern (`_get_client`).
- Improved: Hardened cache data pipeline serialization safety by adding `default=str` helper within `json.dumps()` execution, safely coercing Pydantic dynamic objects and datetimes.
- Added: Mounted explicit `/favicon.ico` endpoint utilizing `FileResponse` to handle automatic browser icon lookups natively.
- Fixed: Corrected Docker image context build path for `favicon.png` targeting the web source asset directory (`WEB/static/images/favicon.png`) within `Dockerfile`.

## 2026-08-23 — DB writes, health check, Dockerization for `API/`

- Added DB write-on-request logging to `GET /api/weather` (sync) and `GET /api/v2/weather` (async), mirroring the existing pattern used by `/`. Both log `WeatherRequest` rows (success/error, `temp_c`/`condition` or `error_message`) with distinct `source` values (`"api"`, `"api-v2"`).
- Added `API/async_db.py`: a new async SQLAlchemy engine (`create_async_engine` + `async_sessionmaker`, `asyncpg` driver) local to `API/` only — derives `ASYNC_DATABASE_URL` from the existing `Config.DATABASE_URL` by swapping the driver scheme to `postgresql+asyncpg://`.
- Added `GET /api/v2/health`: async mirror of the sync `/health` endpoint, running a real `SELECT 1` through the new async engine.
- **Refactor**: extracted `get_snow_state` out of `WeatherService` into a new standalone module `snow.py` at the repo root — it's a pure function with no I/O, so it never needed to be a class method. This decouples snow calculations from `services.py`'s module-level `cache_service = CacheService()` singleton, letting `API/` use `get_snow_state` without pulling in the sync Redis client it doesn't need. All call sites (`WEB/app.py`, `WEB/api_routes.py`, `API/main.py`) and tests updated accordingly.
- Added `API/Dockerfile` (flat-copy style, matching `WEB/Dockerfile`) and a new `api` service in `docker-compose.yml`, mirroring `web`'s dependency structure (`weather_db`, `cache`, `migration`). Verified end-to-end via `docker-compose up --build`: `/api/v2/health` and `/api/v2/weather` both respond correctly through the Docker network.
- Added `asyncpg` to `requirements.txt`.

## 2026-08-22 — New async FastAPI service (`API/`)

- Added a new, fully separate third service (`API/`) alongside `WEB/` and `CLI/`, built on FastAPI + Uvicorn, sharing root-level `models.py`/`config.py`. `WEB/services.py` (sync, `requests`) stays completely untouched; `API/async_services.py` is a new, independent async mirror using `httpx.AsyncClient`.
- Implemented `GET /api/v2/weather`: mirrors the existing sync `/api/weather` contract practical — `city` is a required query parameter, no IP auto-detection, no elevation lookup (deferred; not in scope for v1). Also returns `snow_state`/`snow_forecast` (added to `/api/weather` on 2026-08-21), reusing `WeatherService.get_snow_state` directly — pure function, no I/O, safe to call from async code as-is.
- `API/main.py`: FastAPI `lifespan` context manager creates a single `httpx.AsyncClient` at startup (stored in `app.state.http_client`) and closes it on shutdown, avoiding per-request client creation/TCP handshake overhead.
- `API/async_services.py`: `AsyncWeatherService.get_weather_async` — async mirror of `WeatherService.get_weather` (same cache-aside logic, same error handling for 401/403/400/non-JSON/network errors), using the shared `httpx.AsyncClient` passed in as a parameter.
- `API/async_cache.py`: `AsyncCacheService` — async mirror of `WEB/cache.py`'s `CacheService`, using `redis.asyncio` instead of sync `redis-py`.
- Added `API/__init__.py` and `CLI/__init__.py` (re-export pattern, matching `WEB/__init__.py`) to fix a `mypy` "Duplicate module named 'main'" conflict between `API/main.py` and `CLI/main.py`.
- Added `fastapi`, `uvicorn`, `httpx` to `requirements.txt`, reorganized the file into commented sections (WEB/Flask, API/FastAPI, shared HTTP/DB/caching/validation, scheduling, dev tooling).
- Verified end-to-end locally via `uvicorn API.main:app --reload` against the real WeatherAPI.
- **Not yet done** (tracked as follow-ups): `API/` test suite, `API/Dockerfile` + docker-compose integration, Pydantic v2 request/response schemas, DB write-on-request logging (planned for both `/api/weather` and `/api/v2/weather`, the latter requiring a new async SQLAlchemy engine).

## 2026-08-21 — Snow forecast in JSON API

- Extended `/api/weather` response with two derived fields built from `WeatherService.get_snow_state`: `snow_state` (today's snow conditions) and `snow_forecast` (per-day snow conditions across the returned forecast window), mirroring logic already used by the web UI (`/`).
- Added `tests/test_routes.py` coverage for both the populated-forecast case and the empty-forecast edge case (falls back to `{"status": "No snow data"}` and an empty `snow_forecast` list).
- Updated the `/api/weather` Swagger/OpenAPI description (`docs`/`/apidocs`) to document the new fields.

## 2026-08-18 — Periodic DB cleanup via APScheduler

- Replaced the probabilistic (0.01% per-request) call to `dbclear.clear()` in `app.py` with a deterministic scheduled job: new `WEB/scheduler.py` uses APScheduler's `BackgroundScheduler` to run cleanup every 7 days.
- Solved the multi-worker duplication problem (4 Gunicorn workers would otherwise each start their own scheduler) with a leader-election-via-lock-file pattern: workers race to atomically create `/tmp/scheduler_leader.lock` via `os.open(..., O_CREAT | O_EXCL | O_WRONLY)`; only the worker that wins runs the scheduler. Documented as a known limitation: a restarted leader worker won't reclaim leadership until the next container redeploy.
- `init_scheduler()` wired into `app.py`, called after `Config.validate()`.
- Added `tests/test_scheduler.py` (5 tests): lock-file acquisition (file absent/present), `run_dbclear_job` session handling, and `init_scheduler` branch coverage (leader vs. non-leader) via mocking.
- Updated `docs/ARCHITECTURE.md`: documented the new module and the leader-election design, removed the stale reference to probabilistic cleanup, corrected the outdated `-w 8` worker count to the actual `-w 4`.

## 2026-08-17 – Snow state calculation logic fix & unit tests

- Fixed a logic bug in `WeatherService.get_snow_state`: eliminated false-positive `Ice crust` statuses on bare ground during near-zero or positive temperatures by enforcing strict snow depth checks (`snow_depth_cm > 0` or `snow_24h_cm > 0`) and proper diurnal freeze-thaw evaluation (`max_temp_c > 0 and min_temp_c < 0`).
- Fully integrated previously unaccessed parameters and variables into the snow state decision tree: `min_temp_c`, `max_temp_c`, `wind_kph`, and the calculated `snow_density`.
- Added a comprehensive parameterized unit test suite in `tests/test_snow_state.py` covering all 11 distinct meteorological scenarios and branching paths, fully verified via `pytest`.
- Maintained clean code quality standards: all modifications successfully passed `mypy` type checking alongside `ruff` and `isort` pre-commit hooks.
- Updated `docs/API.md` and `docs/ARCHITECTURE.md` to match the code: removed the "not rate-limited" notes for `/api/weather`/`api_bp`, documented the actual per-route limits, the `WEB/extensions.py` module, and the `exempt()`-on-blueprint gotcha as a rate-limiting design note.

## 2026-08-17 — API rate limiting

- Closed the documented gap where `/api/weather` and the rest of the `api_bp` blueprint were not rate-limited: applied the same `flask-limiter` limit used on `/` (25 requests/minute per worker, in-memory) directly to `/api/weather` and `/api/apispec.json` via `@limiter.limit("25 per minute")`. `/api/ping` (liveness endpoint for uptime monitors) and `/health` remain unlimited.
- Along the way, moved `limiter = Limiter(...)` out of `app.py` into a new `WEB/extensions.py`, created without an app binding (`limiter.init_app(app)` called separately in `app.py`) — needed so `api_routes.py` could import `limiter` directly for the per-route decorators without a circular import back to `app.py`.
- Initially tried a single blueprint-wide `limiter.limit(...)(api_bp)` plus `limiter.exempt(ping)` to keep `/api/ping` unlimited — in practice `exempt()` didn't take effect on a blueprint-registered view in this `flask-limiter` version (4.1.1): `/api/ping` kept returning `429` under load even after the exempt call ran. Switched to per-route `@limiter.limit(...)` decorators on `get_weather` and `get_apispec` instead, leaving `ping` undecorated — more explicit and it actually works.
- Verified under load (400 sequential requests against 8 gevent workers): `/api/weather` split roughly evenly between `200` and `429` as expected; `/api/ping` returned `200` for effectively all 400 requests with no rate limiting.
- Correction: earlier docs referenced the `/` rate limit as 15/min — the actual code has always been **25/min per worker** (`25 per minute`, ×4 workers in production docs, ×8 workers in the local docker-compose setup which runs gevent with `-w 8`). Docs will be updated to reflect this.

## 2026-08-17 — Logging audit closed & config normalization test coverage

- Completed the logging-level audit (`logger.warning()` vs `logger.error()`/`.exception()`) across `app.py`, `api_routes.py`, `CLI/main.py`, and `services.py` — previously only 1-2 call sites had been reviewed.
- Added `tests/test_config.py` covering the `postgres://` → `postgresql://` normalization in `config.py`: legacy scheme gets rewritten, an already-correct `postgresql://` URL is left untouched (exact-match assertion, not just a prefix check), and the unset case correctly yields `None`.
- Along the way, worked out the correct pattern for testing module-level config computed at import time: `monkeypatch.setenv`/`delenv` plus `importlib.reload(sys.modules["config"])`, with an `autouse` fixture restoring the module to its real state after each test. Also had to patch `dotenv.load_dotenv` at its source (not the `config.load_dotenv` reference) — `reload` re-runs the `from dotenv import load_dotenv` line, which would otherwise silently re-fetch `DATABASE_URL` from `.env` and undo the `delenv`.

## 2026-08-14 — Documentation restructure & spike testing

- Added a spike test (`spike.js`) for sudden traffic bursts, completing the k6 test suite (smoke/load/stress/spike).
- Split documentation: removed the original `performance.md`, added dedicated `PERFORMANCE.md` and `ARCHITECTURE.md`, and added `SECURITY.md` + `CODE_OF_CONDUCT.md` for security policy and community standards.
- Updated README title and structure.

## 2026-08-13 — Gevent migration & load testing

- Investigated a load-testing bottleneck on Render (`connection reset by peer`, multi-second latency) and switched Gunicorn from `sync` to `gevent` workers (`--worker-class gevent --worker-connections 50`), with a follow-up fix pinning a working `psycogreen` version to patch `psycopg2` for gevent compatibility.
- Added `smoke.js` and `load.js` k6 scripts, then `stress.js` (local-only, health/ping/weather endpoints).
- Fixed IP-based city detection to correctly handle datacenter/cloud-provider IPs (e.g. Render's own outbound IP), defaulting to London instead of misidentifying the server as the user.
- Updated the CI/CD workflow to trigger Render deployment via a dedicated deploy action (iterated a few times to get the trigger step right).

## 2026-08-12 — Cloud deployment (Render + Supabase + Upstash)

- Deployed to Render for the first time: added `PORT` environment variable support to the Dockerfile, updated `HEALTHCHECK` and the Gunicorn command to use it (dynamic port binding).
- Added `/api/ping` — a lightweight, database-free liveness endpoint for uptime monitors, plus stronger `User-Agent` checks and an explicit bypass for the ping route so monitors without a `User-Agent` header aren't rejected.
- Added `HEAD` method support to the root route and ping endpoints for monitors that use `HEAD` requests.
- Documented the live deployment: infrastructure notes, availability/known limitations, and a live demo link in the README.
- Renamed the project.
- Added a roadmap, maintenance notice, and a "live engineering" section (git flow, commit conventions) to the README.

## 2026-08-11 — Redis config hardening & UI refactor

- Refactored Redis configuration to accept a single `REDIS_URL` (replacing separate host/port config) — required for Upstash's `rediss://` connection string format; updated tests accordingly.
- Fixed cache initialization to handle empty/placeholder/localhost Redis hosts gracefully.
- Refactored the weather app's HTML template to use server-side Jinja2 rendering, removing an earlier client-side JS-fetching approach (which had briefly replaced the original Jinja2 template).
- Added, then effectively abandoned, a `vercel.json` for potential Vercel deployment — the architecture (server-rendered Flask, not a separate frontend) doesn't fit Vercel's model.

## 2026-08-10 — Redis caching

- Added Redis caching for `WeatherService` responses (cache-aside pattern), with tests for cache hits.
- Fixed a Content-Security-Policy conflict that broke `/apidocs` (Swagger UI): added a custom `after_request` security-headers hook, registered before `Talisman(app, ...)` so it overrides Talisman's default CSP for Swagger's inline script — Flask runs `after_request` hooks in reverse registration order.
- Updated the architecture diagram and README with Redis caching details.

## 2026-08-01 — Documentation

- Updated the README with the project's development history.

## 2026-07-25 — Security & observability

- Added security hardening via `flask-talisman`.
- Added Prometheus metrics integration (`/metrics`).
- Updated the README and architecture diagram with API details.

## 2026-07-24 — JSON REST API

- Added `api_routes.py` with the `/api/weather` endpoint (and tests), plus an OpenAPI/Swagger-documented JSON REST API served at `/apidocs`.
- Refactored logging into a structured JSON format with clearer error handling.

## 2026-07-23 — Health checks & CI fixes

- Added health-check endpoints for both the web app and database connectivity, wired into CI.
- Fixed a CI healthcheck failure caused by environment variables being scoped incorrectly (moved to job level).
- Updated the project architecture diagram and README to reflect the new structure.

## 2026-07-20 – 2026-07-22 — Testing infrastructure & CI maturity

- Added `mypy` static type checking across the codebase.
- Added a `.gitignore` entry for cache directories.
- Built out the GitHub Actions CI workflow: PostgreSQL readiness checks, corrected pytest volume mounts and commands, `TEST_DATABASE_URL` wiring, improved coverage reporting, and a test for the automated DB-clearing job (`db_clear`).
- Added Codecov integration and badge.
- Added `pre-commit` configuration (and did a pass fixing imports/formatting across the whole codebase to match it).
- Added contributing guidelines and license information, and the initial project README with setup instructions and a CI badge.

## 2026-07-14 – 2026-07-19 — Test suite build-out

- Built the pytest suite incrementally: `CityRequestSchema` validation tests, `WeatherService.get_weather` tests (including error branches, network failures, and the `get_city_by_ip` fallback chain), Flask route tests with mocked dependencies, and integration tests against a dedicated test PostgreSQL container.
- Fixed the CI Docker build to run the full suite correctly.

## 2026-07-10 – 2026-07-11 — Persistence & containerization

- Added PostgreSQL persistence via SQLAlchemy, with Alembic migrations and Marshmallow input validation.
- Added Docker Compose (app + database) and the initial GitHub Actions CI workflow.

## 2026-06-28 – 2026-06-30 — Web interface

- Added a Flask web interface alongside the existing CLI, reorganizing the project into separate `CLI/` and `WEB/` directories.
- Extracted a shared service layer used by both the CLI and the web app.
- Bug fixes across the web interface and shared services.

## 2026-06-24 — Initial CLI prototype

- Initial CLI weather app: fetches and displays current conditions and forecast for a city.
- Iterated on CLI output formatting and forecast features across several same-day commits.
- Added a first README.
