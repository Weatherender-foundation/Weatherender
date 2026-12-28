# Graph Report - weatherender  (2026-12-28)

## Corpus Check

- 139 files · ~104,676 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 74 file(s) not represented in the graph (top: .ttf 54, (none) 11, .ini 3)
- WARNING: 74 of 247 files seen (30%) have no supported extractor and are missing from this graph entirely. It may look complete while representing only part of the codebase.

## Summary

- 1512 nodes · 2132 edges · 119 communities (98 shown, 21 thin omitted)
- Extraction: 93% EXTRACTED · 7% INFERRED · 0% AMBIGUOUS · INFERRED: 142 edges (avg confidence: 0.92)
- Token cost: 0 input · 0 output

## Graph Freshness

- Built from commit: `18e1e4cc`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)

- patch
- services
- Changelog
- CityRequestSchema
- env
- env
- TestRoutes
- scheduler.py
- Weatherender
- Code Review and Quality
- Test-Driven Development
- app.py
- speckit-analyze/SKILL.md
- API and Interface Design
- Endpoints
- ref_k6
- .get_weather_async
- AsyncCacheService
- with
- Performance Testing
- CLI/main.py
- API/main.py
- updates
- logging_config.py
- get_weather_v2
- attributes
- TestApiRoutes
- Agent Instructions
- Execution Steps
- attributes
- dependabot-automerge.yml
- Data Model: Android DTOs from `WeatherResponseV2`
- Implementation Tasks: Android Weather Widgets & App
- WeatherResponseV2
- body
- body
- post_mortem.yml
- conftest.py
- determine_bg_class
- print_startup_banner
- models.py
- Deployment Guide
- Specification Quality Checklist: Android Weather Widgets
- Feature Specification: Android App with Main Screen and Widgets
- WeatherRequest
- speckit-plan/SKILL.md
- speckit-specify/SKILL.md
- speckit-tasks/SKILL.md
- CONTRIBUTING.md
- Architecture and Project Structure
- Snow Surface Condition Index (SSCI)
- canvas-design/SKILL.md
- Quick Start
- Contributing
- Troubleshooting
- hooks
- Real Web Visual Effects (from `style.css`)
- User Scenarios & Testing
- with_server.py
- get_snow_state
- i18n.js
- renderChart
- speckit-checklist/SKILL.md
- Theme Factory Skill
- Web Application Testing
- Implementation Plan: Android Weather Widgets & App
- Frontend Design
- speckit-clarify/SKILL.md
- speckit-implement/SKILL.md
- get_apispec
- Contributor Covenant Code of Conduct
- Frequently Asked Questions
- Phase 2: Foundational Data Layer
- TestDBClear
- speckit-constitution/SKILL.md
- speckit-taskstoissues/SKILL.md
- Releasing Weatherender
- Production / Demo
- Security Policy
- Trademarks and Project Names
- Arctic Frost
- Botanical Garden
- Desert Rose
- Forest Canopy
- Golden Hour
- Midnight Galaxy
- Modern Minimalist
- Ocean Depths
- Sunset Boulevard
- Tech Innovation
- 1. Component Responsibilities
- Project Governance
- Maintainers
- Phase 10: US8 — Unit Toggle with DataStore Persistence (P3, Skippable)
- Phase 6: US3 — Main App Screen (Compose)
- Phase 7: US4 — Visual Style Parity (Static)
- Phase 8: US6 — Ambient Background Orbs & Canvas Atmospheric Effects (P3, Skippable)
- Adopters
- add_security_headers
- Antitrust Policy
- shutdown_session
- Phase 3: US1 — Current Weather Widget (Glance)
- Phase 5: US5 — Widget Configuration (Compose Activity)
- Cross-Cutting Concerns
- Support
- Phase 4: US2 — 3-Day Forecast Widget (Glance)
- Phase 9: US7 — 24-Hour Forecast Table (P3, Skippable)
- bundle-artifact.sh
- init-artifact.sh
- FUNDING.yml
- check_limit.sh
- weatherender

## God Nodes (most connected - your core abstractions)

1. `Changelog` - 56 edges
2. `WeatherRequest` - 33 edges
3. `TestRoutes` - 33 edges
4. `Config` - 25 edges
5. `TestGetWeather` - 24 edges
6. `get_snow_state()` - 19 edges
7. `Code Review and Quality` - 19 edges
8. `AsyncCacheService` - 18 edges
9. `CityRequestSchema` - 18 edges
10. `WeatherService` - 18 edges

## Surprising Connections (you probably didn't know these)

- `Response Schema (`200 OK`)` --references--> `WeatherResponseV2`  [INFERRED]
  docs/API.md → src/weatherender/API/pydantic_schemas.py
- `2.1 API DTOs (`data/api/WeatherApiDto.kt`)` --references--> `WeatherResponseV2`  [INFERRED]
  specs/001-android-weather-widgets/plan.md → src/weatherender/API/pydantic_schemas.py
- `Deliverables Checklist` --references--> `WeatherResponseV2`  [INFERRED]
  specs/001-android-weather-widgets/plan.md → src/weatherender/API/pydantic_schemas.py
- `2. Flask-Limiter Blueprint Registry Mismatch & Circular Dependency Resolution ([Issue #10](https://github.com/Weatherender-foundation/Weatherender/issues/10))` --references--> `get_apispec()`  [INFERRED]
  README.md → src/weatherender/WEB/api_routes.py
- `1. Database Pollution Mitigation & HTTP HEAD Short-Circuiting ([Issue #9](https://github.com/Weatherender-foundation/Weatherender/issues/9))` --references--> `SessionLocal()`  [INFERRED]
  README.md → src/weatherender/models.py

## Import Cycles

- None detected.

## Communities (119 total, 21 thin omitted)

### Community 0 - "patch"

Cohesion: 0.07
Nodes (5): CacheService, _request_weather(), TestCache, TestGetCityByIp, TestGetWeather

### Community 1 - "services"

Cohesion: 0.05
Nodes (52): build, depends_on, env_file, ports, context, dockerfile, condition, healthcheck (+44 more)

### Community 2 - "Changelog"

Cohesion: 0.05
Nodes (44): 2026-06-24 — Initial CLI prototype, 2026-06-28 – 2026-06-30 — Web interface, 2026-07-10 – 2026-07-11 — Persistence & containerization, 2026-07-20 – 2026-07-22 — Testing infrastructure & CI maturity, 2026-07-23 — Health checks & CI fixes, 2026-07-24 — JSON REST API, 2026-07-25 — Security & observability, 2026-08-01 — Documentation (+36 more)

### Community 3 - "CityRequestSchema"

Cohesion: 0.08
Nodes (9): 2026-07-14 – 2026-07-19 — Test suite build-out, 2026-09-07 - CLI report saving & print handling, Main, main(), print_file(), WeatherReport, CityRequestSchema, TestCLI (+1 more)

### Community 4 - "env"

Cohesion: 0.06
Nodes (36): environment, name, needs, permissions, runs-on, steps, API_PORT, DATABASE_URL (+28 more)

### Community 5 - "env"

Cohesion: 0.06
Nodes (35): permissions, runs-on, steps, timeout-minutes, env, API_PORT, DATABASE_URL, FLASK_PORT (+27 more)

### Community 7 - "scheduler.py"

Cohesion: 0.10
Nodes (8): 2026-08-18 — Periodic DB cleanup via APScheduler, Web Layer (`src/weatherender/WEB/`), clear(), init_scheduler(), run_dbclear_job(), try_acquire_leadership(), TestConfig, TestScheduler

### Community 8 - "Weatherender"

Cohesion: 0.06
Nodes (31): 1. Database Pollution Mitigation & HTTP HEAD Short-Circuiting ([Issue #9](https://github.com/Weatherender-foundation/Weatherender/issues/9)), 1. Smoke Test (Render — verify the live deployment is alive and stable), 2. Flask-Limiter Blueprint Registry Mismatch & Circular Dependency Resolution ([Issue #10](https://github.com/Weatherender-foundation/Weatherender/issues/10)), 2. Load Test (Render — realistic traffic across all endpoints), 3. Stress Test (local — find the system's breaking point) — [running locally](#quick-start-docker), 4. Spike Test (local — validate resilience against sudden traffic bursts) — [running locally](#quick-start-docker), About the Author, Also see the [GitHub Wiki](https://github.com/Weatherender-foundation/Weatherender/wiki) (+23 more)

### Community 9 - "Code Review and Quality"

Cohesion: 0.07
Nodes (29): 1. Correctness, 2. Readability & Simplicity, 3. Architecture, 4. Security, 5. Performance, Change Descriptions, Change Sizing, Code Review and Quality (+21 more)

### Community 10 - "Test-Driven Development"

Cohesion: 0.07
Nodes (29): Browser Testing with DevTools, Common Rationalizations, DAMP Over DRY in Tests, Decision Guide, Discover the Stack First, Name Tests Descriptively, One Assertion Per Concept, Overview (+21 more)

### Community 11 - "app.py"

Cohesion: 0.10
Nodes (5): SessionLocal(), get_weather(), check_user_agent(), health_check(), index()

### Community 12 - "speckit-analyze/SKILL.md"

Cohesion: 0.08
Nodes (25): 1. Initialize Analysis Context, 2. Load Artifacts (Progressive Disclosure), 3. Build Semantic Models, 4. Detection Passes (Token-Efficient Analysis), 5. Severity Assignment, 6. Produce Compact Analysis Report, 7. Provide Next Actions, 8. Offer Remediation (+17 more)

### Community 13 - "API and Interface Design"

Cohesion: 0.08
Nodes (24): 1. Contract First, 2. Consistent Error Semantics, 3. Validate at Boundaries, 4. Prefer Addition Over Modification, 5. Predictable Naming, 6. Honouring an Idempotency Key, API and Interface Design, Common Rationalizations (+16 more)

### Community 14 - "Endpoints"

Cohesion: 0.08
Nodes (25): 1. FastAPI v2 Validation Errors (`422 Unprocessable Entity`), 2. Flask v1 Validation Errors (`400 Bad Request`), 3. City Not Found (`404 Not Found`), 4. Upstream Provider Errors (`502 Bad Gateway`), 5. Rate Limit Exceeded (`429 Too Many Requests`), API Reference, Endpoints, Error Format (+17 more)

### Community 15 - "ref_k6"

Cohesion: 0.08
Nodes (15): options, cities, options, cities, options, options, options, cities (+7 more)

### Community 16 - ".get_weather_async"

Cohesion: 0.21
Nodes (4): _request_weather(), client(), TestAsyncWeatherService, run_test()

### Community 17 - "AsyncCacheService"

Cohesion: 0.17
Nodes (3): 2026-08-24 — `API/` test suite, AsyncCacheService, TestAsyncCacheService

### Community 18 - "with"

Cohesion: 0.08
Nodes (23): permissions, runs-on, steps, jobs, build, name, on, push (+15 more)

### Community 19 - "Performance Testing"

Cohesion: 0.09
Nodes (21): 2026-08-22 — New async FastAPI service (`API/`), Async API v2 Testing — A Counter-Intuitive Result (Historical, pre-rate-limiting methodology), Baseline (sync Gunicorn workers, 4 workers), Fix 1 — Switch to gevent workers, Fix 2 — psycogreen (patch psycopg2 for gevent), Historical Summary (pre-rate-limiting methodology), Load Test (Render) — Investigating a Bottleneck, Load Test v2 (Render) — Initial Run (+13 more)

### Community 20 - "CLI/main.py"

Cohesion: 0.22
Nodes (3): AsyncWeatherService, Config, WeatherService

### Community 21 - "API/main.py"

Cohesion: 0.13
Nodes (3): upgrade(), upgrade(), ProjectAttribution

### Community 22 - "updates"

Cohesion: 0.11
Nodes (18): patterns, update-types, accumulated-patches, major-minor-updates, patterns, update-types, day, interval (+10 more)

### Community 23 - "logging_config.py"

Cohesion: 0.20
Nodes (6): run_migrations_offline(), run_migrations_online(), JsonFormatter, setup_logging(), test_json_formatter_includes_exception_traceback(), test_json_formatter_omits_exception_when_not_present()

### Community 24 - "get_weather_v2"

Cohesion: 0.12
Nodes (6): 2026-09-12 — PyPI packaging fix, lazy DB engine init & automated releases, AsyncSessionLocal(), get_engine(), favicon(), get_weather_v2(), health_check()

### Community 25 - "attributes"

Cohesion: 0.11
Nodes (17): description, label, options, placeholder, value, body, attributes, id (+9 more)

### Community 27 - "Agent Instructions"

Cohesion: 0.12
Nodes (15): Agent Instructions, API and Interface Design, Bad vs Good examples, Branches, Merges, and Commits, Code Review and Quality, Core Execution Rules, Core Operating Rules, Documentation and Changelog (+7 more)

### Community 28 - "Execution Steps"

Cohesion: 0.12
Nodes (15): 1. Initialize Convergence Context, 2. Load Artifacts (Progressive Disclosure), 3. Build the Intent Inventory, 4. Assess the Codebase and Classify Findings, 5. Assign Severity, 6. Present the In-Session Findings Summary, 7. Append Convergence Tasks (or report converged), 8. Provide Next Actions (Handoff) (+7 more)

### Community 29 - "attributes"

Cohesion: 0.12
Nodes (15): description, label, options, placeholder, value, body, attributes, id (+7 more)

### Community 30 - "dependabot-automerge.yml"

Cohesion: 0.12
Nodes (15): if, runs-on, steps, GH_TOKEN, PR_URL, jobs, automerge, name (+7 more)

### Community 31 - "Data Model: Android DTOs from `WeatherResponseV2`"

Cohesion: 0.13
Nodes (14): AttributionDto, Computed/Derived Fields (Android-side), ConditionDto, CurrentDto (from `data["current"]`), Data Model: Android DTOs from `WeatherResponseV2`, DayDto (from `forecastday[i].day`), ForecastDayDto (3 days), ForecastDto (from `data["forecast"]`) (+6 more)

### Community 32 - "Implementation Tasks: Android Weather Widgets & App"

Cohesion: 0.13
Nodes (14): Cross-Cutting & Verification, Implementation Tasks: Android Weather Widgets & App, Notes, Phase 10: US8 — Unit Toggle with DataStore Persistence (P3, Skippable) — COMPLETED, Phase 1: Setup, Phase 3: US1 — Current Weather Widget (Glance), Phase 4: US2 — 3-Day Forecast Widget (Glance), Phase 5: US5 — Widget Configuration (Compose Activity) (+6 more)

### Community 33 - "WeatherResponseV2"

Cohesion: 0.24
Nodes (11): 2026-08-25 — Pydantic v2 validation for `/api/v2/weather` & Docker fix, 2026-08-27 – Production Release v2.0.0 & FastAPI Migration, 2026-08-27 - Pydantic v2 Response Model for API v2, API Contract (Endpoints Consumed), Assumptions, Phase 2: Foundational Data Layer, ProjectAttributionResponse, SnowForecast (+3 more)

### Community 35 - "body"

Cohesion: 0.14
Nodes (13): description, label, placeholder, value, body, attributes, id, type (+5 more)

### Community 36 - "body"

Cohesion: 0.14
Nodes (13): description, label, placeholder, render, body, attributes, id, type (+5 more)

### Community 37 - "post_mortem.yml"

Cohesion: 0.14
Nodes (13): description, label, placeholder, body, attributes, id, type, validations (+5 more)

### Community 39 - "conftest.py"

Cohesion: 0.23
Nodes (6): 2026-08-31 — Fixed retry decorator ordering & test isolation for rate limiter, api_client(), db_session(), fake_weather_response(), reset_cache_client(), reset_limiter()

### Community 41 - "print_startup_banner"

Cohesion: 0.24
Nodes (4): print_startup_banner(), on_starting(), test_gunicorn_prints_startup_banner_once(), test_print_startup_banner()

### Community 43 - "Deployment Guide"

Cohesion: 0.17
Nodes (12): 1. Production Stack, 2. Database Setup (Supabase), 3. Cache Setup (Upstash), 4. Application Deployment (Render), 5. GitHub Container Registry, 6. Keeping the Free Tier Warm, 7. Rollback, 8. Local Development (+4 more)

### Community 44 - "Specification Quality Checklist: Android Weather Widgets"

Cohesion: 0.17
Nodes (10): Content Quality, Feature Readiness, Notes, Requirement Completeness, Specification Quality Checklist: Android Weather Widgets, Direct Python dependencies, External services and data sources, Project license boundary (+2 more)

### Community 45 - "Feature Specification: Android App with Main Screen and Widgets"

Cohesion: 0.17
Nodes (11): Acceptance Criteria, Architecture & Scope, Explicit Non-Goals, Feature Specification: Android App with Main Screen and Widgets, Functional Requirements, Key Entities, Measurable Outcomes, Module Inventory (+3 more)

### Community 47 - "speckit-plan/SKILL.md"

Cohesion: 0.18
Nodes (10): Completion Report, Done When, Key rules, Mandatory Post-Execution Hooks, Outline, Phase 0: Outline & Research, Phase 1: Design & Contracts, Phases (+2 more)

### Community 48 - "speckit-specify/SKILL.md"

Cohesion: 0.18
Nodes (10): Completion Report, Done When, For AI Generation, Mandatory Post-Execution Hooks, Outline, Pre-Execution Checks, Quick Guidelines, Section Requirements (+2 more)

### Community 49 - "speckit-tasks/SKILL.md"

Cohesion: 0.18
Nodes (10): Checklist Format (REQUIRED), Completion Report, Done When, Mandatory Post-Execution Hooks, Outline, Phase Structure, Pre-Execution Checks, Task Generation Rules (+2 more)

### Community 50 - "CONTRIBUTING.md"

Cohesion: 0.18
Nodes (8): Authors, Contributors, Copyright, Project author, Checklist, Related issue(s), Type of change, What & why

### Community 51 - "Architecture and Project Structure"

Cohesion: 0.18
Nodes (11): 1. High-Level Architecture Overview, 2. Tech Stack & Infrastructure, 3. Directory & File Structure, 5. System Execution & Data Flow, 6. Infrastructure, Observability & Cloud Deployment, 7. Local vs production process model, Architecture and Project Structure, Async JSON API (`/api/v2/weather`) — writes a request record on every call, fully async (+3 more)

### Community 52 - "Snow Surface Condition Index (SSCI)"

Cohesion: 0.18
Nodes (9): Completed, Planned, Roadmap, Under consideration, Decision logic (simplified), Input parameters, Possible status values, Snow Surface Condition Index (SSCI) (+1 more)

### Community 53 - "canvas-design/SKILL.md"

Cohesion: 0.20
Nodes (9): CANVAS CREATION, DEDUCING THE SUBTLE REFERENCE, DESIGN PHILOSOPHY CREATION, ESSENTIAL PRINCIPLES, FINAL STEP, HOW TO GENERATE A VISUAL PHILOSOPHY, MULTI-PAGE OPTION, PHILOSOPHY EXAMPLES (+1 more)

### Community 54 - "Quick Start"

Cohesion: 0.20
Nodes (9): Design & Style Guidelines, Quick Start, Reference, Step 1: Initialize Project, Step 2: Develop Your Artifact, Step 3: Bundle to Single HTML File, Step 4: Share Artifact with User, Step 5: Testing/Visualizing the Artifact (Optional) (+1 more)

### Community 55 - "Contributing"

Cohesion: 0.20
Nodes (10): Before submitting a PR, Branch workflow, Code style, Commit conventions, Contributing, Local setup, Prerequisites, Reporting issues (+2 more)

### Community 56 - "Troubleshooting"

Cohesion: 0.20
Nodes (9): Alembic / database errors, CLI, CLI requires DATABASE_URL even for a simple query, `docker compose up` fails / containers exit immediately, Local development, Redis connection refused, Report file not appearing, Still stuck? (+1 more)

### Community 57 - "hooks"

Cohesion: 0.20
Nodes (9): additional_dependencies, args, id, language_version, stages, repos, hooks, repo (+1 more)

### Community 58 - "Real Web Visual Effects (from `style.css`)"

Cohesion: 0.20
Nodes (9): Atmospheric Effects & Animations, Condition-Based Backgrounds (lines 109-175), Daily Gusts Fallback (from `app.py` lines 334-336), Hourly Table: 24-Hour Selection Logic (from `app.py` lines 252-281), Pseudo-element Colors per Condition (lines 136-175), Real Web Visual Effects (from `style.css`), Reduced Motion (lines 834-841), Research Findings: Web Visual Effects & Logic Parity (+1 more)

### Community 59 - "User Scenarios & Testing"

Cohesion: 0.20
Nodes (10): Edge Cases, User Scenarios & Testing, User Story 1 - View Current Weather Widget (Priority: P1), User Story 2 - View 3-Day Forecast Widget (Priority: P1), User Story 3 - Main App Screen (Priority: P1), User Story 4 - Visual Style Parity with Web UI (Priority: P2), User Story 5 - Widget Configuration (Priority: P2), User Story 6 - Ambient Animated Background (Priority: P3, Skippable) (+2 more)

### Community 61 - "get_snow_state"

Cohesion: 0.33
Nodes (5): 2026-08-23 — DB writes, health check, Dockerization for `API/`, get_snow_state(), _snow_status(), test_get_snow_state(), test_get_snow_state_includes_current_snowfall_intensity()

### Community 62 - "i18n.js"

Cohesion: 0.44
Nodes (6): applyLanguage(), elementValues(), interpolate(), t(), translateText(), updateToggle()

### Community 63 - "renderChart"

Cohesion: 0.36
Nodes (6): chartValue(), createSvgElement(), formatChartValue(), renderChart(), renderCharts(), renderUnits()

### Community 64 - "speckit-checklist/SKILL.md"

Cohesion: 0.25
Nodes (7): Anti-Examples: What NOT To Do, Checklist Purpose: "Unit Tests for English", Example Checklist Types & Sample Items, Execution Steps, Post-Execution Checks, Pre-Execution Checks, User Input

### Community 65 - "Theme Factory Skill"

Cohesion: 0.25
Nodes (7): Application Process, Create your Own Theme, Purpose, Theme Details, Theme Factory Skill, Themes Available, Usage Instructions

### Community 66 - "Web Application Testing"

Cohesion: 0.25
Nodes (7): Best Practices, Common Pitfall, Decision Tree: Choosing Your Approach, Example: Using with_server.py, Reconnaissance-Then-Action Pattern, Reference Files, Web Application Testing

### Community 67 - "Implementation Plan: Android Weather Widgets & App"

Cohesion: 0.25
Nodes (7): Architecture Overview, Deliverables Checklist, Gate Approvals Required, Implementation Plan: Android Weather Widgets & App, Phase 1: Setup (Gradle, Manifest, Project Structure), Phase Structure (Sequential, No Skipping), Testing Strategy

### Community 68 - "Frontend Design"

Cohesion: 0.29
Nodes (6): Design principles, Frontend Design, Ground your designs in the subject matter, More on writing in design, Process: plan, review against the brief, build, critique, Restraint and self-critique

### Community 69 - "speckit-clarify/SKILL.md"

Cohesion: 0.29
Nodes (6): Completion Report, Done When, Mandatory Post-Execution Hooks, Outline, Pre-Execution Checks, User Input

### Community 70 - "speckit-implement/SKILL.md"

Cohesion: 0.29
Nodes (6): Completion Report, Done When, Mandatory Post-Execution Hooks, Outline, Pre-Execution Checks, User Input

### Community 71 - "get_apispec"

Cohesion: 0.33
Nodes (3): 2026-08-17 — API rate limiting, get_apispec(), ping()

### Community 72 - "Contributor Covenant Code of Conduct"

Cohesion: 0.29
Nodes (7): Attribution, Contributor Covenant Code of Conduct, Enforcement, Enforcement Responsibilities, Our Pledge, Our Standards, Scope

### Community 73 - "Frequently Asked Questions"

Cohesion: 0.29
Nodes (6): API, Caching & Performance, Frequently Asked Questions, General, Installation & Local Development, Live Demo

### Community 74 - "Phase 2: Foundational Data Layer"

Cohesion: 0.29
Nodes (7): 2.1 API DTOs (`data/api/WeatherApiDto.kt`), 2.2 OkHttp Client (`data/api/ApiClient.kt`), 2.3 DataStore Preferences (`data/config/Preferences.kt`), 2.4 JsonFileCache (`data/cache/JsonFileCache.kt`), 2.5 Repository (`data/repository/WeatherRepository.kt`), 2.6 WorkManager Worker (`data/worker/WeatherRefreshWorker.kt`), Phase 2: Foundational Data Layer

### Community 76 - "speckit-constitution/SKILL.md"

Cohesion: 0.33
Nodes (5): Outline, Post-Execution Checks, Pre-Execution Checks, Scope Guard, User Input

### Community 77 - "speckit-taskstoissues/SKILL.md"

Cohesion: 0.33
Nodes (5): Deprecation Notice, Outline, Post-Execution Checks, Pre-Execution Checks, User Input

### Community 79 - "Releasing Weatherender"

Cohesion: 0.33
Nodes (5): Prerequisites, Release process, Releasing Weatherender, Rollback, Versioning policy

### Community 80 - "Production / Demo"

Cohesion: 0.33
Nodes (6): 429 Too Many Requests, Cold starts (30–50 s), Database paused (Supabase), `/health` or `/api/v2/health` returns 503, Migrations not applied after deploy, Production / Demo

### Community 81 - "Security Policy"

Cohesion: 0.33
Nodes (6): How to Report, Reporting a Vulnerability, Response Timeline, Security Policy, Security Practices in Weatherender, Supported Versions

### Community 82 - "Trademarks and Project Names"

Cohesion: 0.33
Nodes (5): Allowed factual references, Project names, Requesting permission, Restricted use, Trademarks and Project Names

### Community 83 - "Arctic Frost"

Cohesion: 0.40
Nodes (4): Arctic Frost, Best Used For, Color Palette, Typography

### Community 84 - "Botanical Garden"

Cohesion: 0.40
Nodes (4): Best Used For, Botanical Garden, Color Palette, Typography

### Community 85 - "Desert Rose"

Cohesion: 0.40
Nodes (4): Best Used For, Color Palette, Desert Rose, Typography

### Community 86 - "Forest Canopy"

Cohesion: 0.40
Nodes (4): Best Used For, Color Palette, Forest Canopy, Typography

### Community 87 - "Golden Hour"

Cohesion: 0.40
Nodes (4): Best Used For, Color Palette, Golden Hour, Typography

### Community 88 - "Midnight Galaxy"

Cohesion: 0.40
Nodes (4): Best Used For, Color Palette, Midnight Galaxy, Typography

### Community 89 - "Modern Minimalist"

Cohesion: 0.40
Nodes (4): Best Used For, Color Palette, Modern Minimalist, Typography

### Community 90 - "Ocean Depths"

Cohesion: 0.40
Nodes (4): Best Used For, Color Palette, Ocean Depths, Typography

### Community 91 - "Sunset Boulevard"

Cohesion: 0.40
Nodes (4): Best Used For, Color Palette, Sunset Boulevard, Typography

### Community 92 - "Tech Innovation"

Cohesion: 0.40
Nodes (4): Best Used For, Color Palette, Tech Innovation, Typography

### Community 94 - "4. Component Responsibilities"

Cohesion: 0.40
Nodes (5): 4. Component Responsibilities, Async API Layer (`src/weatherender/API/`), CLI (`src/weatherender/CLI/`), Core Domain Services (`services.py`, `schemas.py`, `snow.py`), Data & Caching Engine (`models.py`, `cache.py`, `alembic/`)

### Community 95 - "Project Governance"

Cohesion: 0.40
Nodes (5): Changes to this document, Conflict resolution, Decision making, Project Governance, Roles

### Community 96 - "Maintainers"

Cohesion: 0.40
Nodes (5): Becoming a Maintainer, Core Maintainers, Emeritus Maintainers, Maintainers, Responsibilities

### Community 97 - "Phase 10: US8 — Unit Toggle with DataStore Persistence (P3, Skippable)"

Cohesion: 0.40
Nodes (5): 10.1 `data/config/Preferences.kt` additions, 10.2 `ui/app/components/UnitToggleButton.kt`, 10.3 `ui/app/MainScreenViewModel` additions, 10.4 Widget Isolation, Phase 10: US8 — Unit Toggle with DataStore Persistence (P3, Skippable)

### Community 98 - "Phase 6: US3 — Main App Screen (Compose)"

Cohesion: 0.40
Nodes (5): 6.1 `ui/app/MainActivity.kt`, 6.2 `ui/app/MainScreenViewModel.kt`, 6.3 `ui/app/MainScreen.kt`, 6.4 `ui/app/components/` — Shared Compose Components, Phase 6: US3 — Main App Screen (Compose)

### Community 99 - "Phase 7: US4 — Visual Style Parity (Static)"

Cohesion: 0.40
Nodes (5): 7.1 `ui/theme/ConditionTheme.kt`, 7.2 `ui/theme/Gradients.kt`, 7.3 `ui/theme/Typography.kt`, 7.4 `ui/theme/CardStyles.kt`, Phase 7: US4 — Visual Style Parity (Static)

### Community 100 - "Phase 8: US6 — Ambient Background Orbs & Canvas Atmospheric Effects (P3, Skippable)"

Cohesion: 0.40
Nodes (5): 8.1 `ui/effects/AmbientOrbs.kt`, 8.2 `ui/effects/HeroOrb.kt`, 8.3 `ui/effects/AtmosphericEffects.kt`, 8.4 `ui/effects/FloatInAnimation.kt`, Phase 8: US6 — Ambient Background Orbs & Canvas Atmospheric Effects (P3, Skippable)

### Community 101 - "Adopters"

Cohesion: 0.50
Nodes (4): Adopters, How to be listed, License and support, Public adopters

### Community 103 - "Antitrust Policy"

Cohesion: 0.50
Nodes (4): Antitrust Policy, Handling concerns, Licensing and independence, Prohibited conduct

### Community 105 - "Phase 3: US1 — Current Weather Widget (Glance)"

Cohesion: 0.50
Nodes (4): 3.1 `ui/current/CurrentWidget.kt`, 3.2 `ui/current/CurrentWidgetContent.kt`, 3.3 `ui/current/CurrentWidgetTheme.kt`, Phase 3: US1 — Current Weather Widget (Glance)

### Community 106 - "Phase 5: US5 — Widget Configuration (Compose Activity)"

Cohesion: 0.50
Nodes (4): 5.1 `ui/config/WidgetConfigActivity.kt`, 5.2 `ui/config/WidgetConfigScreen.kt`, 5.3 Manifest Registration, Phase 5: US5 — Widget Configuration (Compose Activity)

### Community 107 - "Cross-Cutting Concerns"

Cohesion: 0.50
Nodes (4): Cross-Cutting Concerns, Error Handling, Offline Support, Rate Limiting

### Community 108 - "Support"

Cohesion: 0.50
Nodes (4): How to get support, Response time, Support, What is **not** supported

### Community 110 - "Phase 4: US2 — 3-Day Forecast Widget (Glance)"

Cohesion: 0.67
Nodes (3): 4.1 `ui/forecast/ForecastWidget.kt`, 4.2 `ui/forecast/ForecastWidgetContent.kt`, Phase 4: US2 — 3-Day Forecast Widget (Glance)

### Community 111 - "Phase 9: US7 — 24-Hour Forecast Table (P3, Skippable)"

Cohesion: 0.67
Nodes (3): 9.1 `ui/app/components/HourlyForecastTable.kt`, 9.2 `ui/app/MainScreenViewModel` additions, Phase 9: US7 — 24-Hour Forecast Table (P3, Skippable)

## Knowledge Gaps

- **1 isolated node(s):** `weatherender`
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 870 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **21 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions

_Questions this graph is uniquely positioned to answer:_

- **Why does `WeatherResponseV2` connect `WeatherResponseV2` to `Implementation Plan: Android Weather Widgets & App`, `Phase 2: Foundational Data Layer`, `Endpoints`, `API/main.py`, `get_weather_v2`, `Data Model: Android DTOs from`WeatherResponseV2``?**
  _High betweenness centrality (0.086) - this node is a cross-community bridge._
- **Are the 13 inferred relationships involving `WeatherRequest` (e.g. with `2026-08-23 — DB writes, health check, Dockerization for`API/`` and `2026-09-12 — PyPI packaging fix, lazy DB engine init & automated releases`) actually correct?**
  _`WeatherRequest` has 13 INFERRED edges - model-reasoned connections that need verification._
- **What connects `weatherender` to the rest of the system?**
  _1 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `patch` be split into smaller, more focused modules?**
  _Cohesion score 0.06603346901854365 - nodes in this community are weakly interconnected._
- **Why does `Changelog` connect `Changelog` to `WeatherResponseV2`, `CityRequestSchema`, `README.md`, `scheduler.py`, `get_apispec`, `conftest.py`, `AsyncCacheService`, `Performance Testing`, `get_weather_v2`, `TestApiRoutes`, `get_snow_state`?**
  _High betweenness centrality (0.069) - this node is a cross-community bridge._
- **Are the 13 inferred relationships involving `Config` (e.g. with `AsyncCacheService` and `get_engine()`) actually correct?**
  _`Config` has 13 INFERRED edges - model-reasoned connections that need verification._
- **Should `services` be split into smaller, more focused modules?**
  _Cohesion score 0.05079825834542816 - nodes in this community are weakly interconnected._
