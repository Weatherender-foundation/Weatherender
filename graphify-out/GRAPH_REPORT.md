# Graph Report - Weatherender  (2026-12-31)

## Corpus Check

- 149 files · ~109,410 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 75 file(s) not represented in the graph (top: .ttf 54, (none) 12, .ini 3)
- WARNING: 75 of 258 files seen (29%) have no supported extractor and are missing from this graph entirely. It may look complete while representing only part of the codebase.

## Summary

- 1611 nodes · 2253 edges · 127 communities (100 shown, 27 thin omitted)
- Extraction: 94% EXTRACTED · 6% INFERRED · 0% AMBIGUOUS · INFERRED: 145 edges (avg confidence: 0.92)
- Token cost: 0 input · 0 output

## Graph Freshness

- Built from commit: `c3692cff`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)

- patch
- WeatherRequest
- services
- Changelog
- AsyncCacheService
- TestCLI
- config.go
- env
- env
- Weatherender
- TestRoutes
- app.py
- Code Review and Quality
- Test-Driven Development
- settings
- speckit-analyze/SKILL.md
- API and Interface Design
- Endpoints
- ref_k6
- .get_weather_async
- with
- logging_config.py
- updates
- API/main.py
- Agent Instructions
- CLI/main.py
- attributes
- AsyncSessionLocal
- Config
- TestApiRoutes
- weatherender/__init__.py
- Execution Steps
- Production / Demo
- attributes
- dependabot-automerge.yml
- Data Model: Android DTOs from `WeatherResponseV2`
- Implementation Tasks: Android Weather Widgets & App
- Accessibility
- WeatherResponseV2
- body
- body
- post_mortem.yml
- determine_bg_class
- PULL_REQUEST_TEMPLATE.md
- print_startup_banner
- Deployment Guide
- Specification Quality Checklist: Android Weather Widgets
- Feature Specification: Android App with Main Screen and Widgets
- speckit-plan/SKILL.md
- speckit-specify/SKILL.md
- speckit-tasks/SKILL.md
- conftest.py
- Snow Surface Condition Index (SSCI)
- canvas-design/SKILL.md
- Quick Start
- Contributing
- hooks
- Real Web Visual Effects (from `style.css`)
- User Scenarios & Testing
- Performance Testing
- i18n.js
- renderChart
- speckit-checklist/SKILL.md
- Theme Factory Skill
- Web Application Testing
- Implementation Plan: Android Weather Widgets & App
- Frontend Design
- speckit-clarify/SKILL.md
- speckit-implement/SKILL.md
- WeatherRequest
- Contributor Covenant Code of Conduct
- Frequently Asked Questions
- Phase 2: Foundational Data Layer
- speckit-constitution/SKILL.md
- speckit-taskstoissues/SKILL.md
- Releasing Weatherender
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
- github.com/Weatherender-foundation/Weatherender
- weatherender
- TestDBClear
- Async API v2 Testing — A Counter-Intuitive Result (Historical, pre-rate-limiting methodology)
- Production / Demo
- favicon
- get_weather_v2
- Authors

## God Nodes (most connected - your core abstractions)

1. `Changelog` - 58 edges
2. `WeatherRequest` - 33 edges
3. `TestRoutes` - 33 edges
4. `Config` - 25 edges
5. `TestGetWeather` - 24 edges
6. `Weatherender` - 19 edges
7. `get_snow_state()` - 19 edges
8. `Code Review and Quality` - 19 edges
9. `WeatherService` - 18 edges
10. `CityRequestSchema` - 18 edges

## Surprising Connections (you probably didn't know these)

- `2026-08-10 — Redis caching` --references--> `WeatherService`  [INFERRED]
  CHANGELOG.md → src/weatherender/services.py
- `1. Database Pollution Mitigation & HTTP HEAD Short-Circuiting ([Issue #9](https://github.com/Weatherender-foundation/Weatherender/issues/9))` --references--> `SessionLocal()`  [INFERRED]
  README.md → src/weatherender/models.py
- `Data & Caching Engine (`models.py`,`cache.py`,`alembic/`)` --references--> `WeatherRequest`  [INFERRED]
  docs/ARCHITECTURE.md → src/weatherender/models.py
- `Strategy` --references--> `WeatherRequest`  [INFERRED]
  docs/PERFORMANCE.md → src/weatherender/models.py
- `CLI requires DATABASE_URL even for a simple query` --references--> `WeatherRequest`  [INFERRED]
  docs/TROUBLESHOOTING.md → src/weatherender/models.py

## Import Cycles

- None detected.

## Communities (127 total, 27 thin omitted)

### Community 0 - "patch"

Cohesion: 0.06
Nodes (6): 2026-08-22 — New async FastAPI service (`API/`), CacheService, _request_weather(), TestCache, TestGetCityByIp, TestGetWeather

### Community 1 - "WeatherRequest"

Cohesion: 0.06
Nodes (24): 2026-08-18 — Periodic DB cleanup via APScheduler, 1. High-Level Architecture Overview, 2. Tech Stack & Infrastructure, 3. Directory & File Structure, 4. Component Responsibilities, 5. System Execution & Data Flow, 6. Infrastructure, Observability & Cloud Deployment, 7. Local vs production process model (+16 more)

### Community 2 - "services"

Cohesion: 0.05
Nodes (52): build, depends_on, env_file, ports, context, dockerfile, condition, healthcheck (+44 more)

### Community 3 - "Changelog"

Cohesion: 0.04
Nodes (46): 2026-06-24 — Initial CLI prototype, 2026-06-28 – 2026-06-30 — Web interface, 2026-07-10 – 2026-07-11 — Persistence & containerization, 2026-07-20 – 2026-07-22 — Testing infrastructure & CI maturity, 2026-07-23 — Health checks & CI fixes, 2026-07-24 — JSON REST API, 2026-07-25 — Security & observability, 2026-08-01 — Documentation (+38 more)

### Community 4 - "AsyncCacheService"

Cohesion: 0.17
Nodes (3): 2026-08-24 — `API/` test suite, AsyncCacheService, TestAsyncCacheService

### Community 5 - "TestCLI"

Cohesion: 0.08
Nodes (8): is_server_ready(), main(), 2026-09-07 - CLI report saving & print handling, Main, main(), print_file(), WeatherReport, TestCLI

### Community 6 - "config.go"

Cohesion: 0.08
Nodes (30): HTTPConfig, Acceptance for Step 1, `cmd/weatherender-api/main.go`, Completed, Config implementation notes, Configuration contract, Current checks, Current state (+22 more)

### Community 7 - "env"

Cohesion: 0.06
Nodes (36): environment, name, needs, permissions, runs-on, steps, API_PORT, DATABASE_URL (+28 more)

### Community 8 - "env"

Cohesion: 0.06
Nodes (35): permissions, runs-on, steps, timeout-minutes, env, API_PORT, DATABASE_URL, FLASK_PORT (+27 more)

### Community 9 - "Weatherender"

Cohesion: 0.05
Nodes (38): 2026-08-17 — API rate limiting, 1. Database Pollution Mitigation & HTTP HEAD Short-Circuiting ([Issue #9](https://github.com/Weatherender-foundation/Weatherender/issues/9)), 1. Smoke Test (Render — verify the live deployment is alive and stable), 2. Flask-Limiter Blueprint Registry Mismatch & Circular Dependency Resolution ([Issue #10](https://github.com/Weatherender-foundation/Weatherender/issues/10)), 2. Load Test (Render — realistic traffic across all endpoints), 3. Stress Test (local — find the system's breaking point) — [running locally](#quick-start-docker), 4. Spike Test (local — validate resilience against sudden traffic bursts) — [running locally](#quick-start-docker), About the Author (+30 more)

### Community 11 - "app.py"

Cohesion: 0.10
Nodes (11): 2026-08-23 — DB writes, health check, Dockerization for `API/`, get_engine(), SessionLocal(), WeatherService, get_snow_state(),_snow_status(), get_weather(), health_check() (+3 more)

### Community 12 - "Code Review and Quality"

Cohesion: 0.07
Nodes (29): 1. Correctness, 2. Readability & Simplicity, 3. Architecture, 4. Security, 5. Performance, Change Descriptions, Change Sizing, Code Review and Quality (+21 more)

### Community 13 - "Test-Driven Development"

Cohesion: 0.07
Nodes (29): Browser Testing with DevTools, Common Rationalizations, DAMP Over DRY in Tests, Decision Guide, Discover the Stack First, Name Tests Descriptively, One Assertion Per Concept, Overview (+21 more)

### Community 14 - "settings"

Cohesion: 0.07
Nodes (28): rules, formatters, enable, enabled-tags, enable, linters, default, enable (+20 more)

### Community 15 - "speckit-analyze/SKILL.md"

Cohesion: 0.08
Nodes (25): 1. Initialize Analysis Context, 2. Load Artifacts (Progressive Disclosure), 3. Build Semantic Models, 4. Detection Passes (Token-Efficient Analysis), 5. Severity Assignment, 6. Produce Compact Analysis Report, 7. Provide Next Actions, 8. Offer Remediation (+17 more)

### Community 16 - "API and Interface Design"

Cohesion: 0.08
Nodes (24): 1. Contract First, 2. Consistent Error Semantics, 3. Validate at Boundaries, 4. Prefer Addition Over Modification, 5. Predictable Naming, 6. Honouring an Idempotency Key, API and Interface Design, Common Rationalizations (+16 more)

### Community 17 - "Endpoints"

Cohesion: 0.08
Nodes (25): 1. FastAPI v2 Validation Errors (`422 Unprocessable Entity`), 2. Flask v1 Validation Errors (`400 Bad Request`), 3. City Not Found (`404 Not Found`), 4. Upstream Provider Errors (`502 Bad Gateway`), 5. Rate Limit Exceeded (`429 Too Many Requests`), API Reference, Endpoints, Error Format (+17 more)

### Community 18 - "ref_k6"

Cohesion: 0.08
Nodes (15): options, cities, options, cities, options, options, options, cities (+7 more)

### Community 19 - ".get_weather_async"

Cohesion: 0.21
Nodes (4): _request_weather(), client(), TestAsyncWeatherService, run_test()

### Community 20 - "with"

Cohesion: 0.08
Nodes (23): permissions, runs-on, steps, jobs, build, name, on, push (+15 more)

### Community 21 - "logging_config.py"

Cohesion: 0.15
Nodes (5): JsonFormatter, setup_logging(), check_user_agent(), test_json_formatter_includes_exception_traceback(), test_json_formatter_omits_exception_when_not_present()

### Community 22 - "updates"

Cohesion: 0.11
Nodes (18): patterns, update-types, accumulated-patches, major-minor-updates, patterns, update-types, day, interval (+10 more)

### Community 23 - "API/main.py"

Cohesion: 0.15
Nodes (3): Remaining Candidates for the Residual Gap, lifespan(), ProjectAttribution

### Community 24 - "Agent Instructions"

Cohesion: 0.11
Nodes (17): Agent Instructions, API and Interface Design, Bad vs Good examples, Branches, Merges, and Commits, Code Review and Quality, Core Execution Rules, Core Operating Rules, Documentation and Changelog (+9 more)

### Community 25 - "CLI/main.py"

Cohesion: 0.14
Nodes (3): 2026-07-14 – 2026-07-19 — Test suite build-out, CityRequestSchema, TestSchemas

### Community 26 - "attributes"

Cohesion: 0.11
Nodes (17): description, label, options, placeholder, value, body, attributes, id (+9 more)

### Community 27 - "AsyncSessionLocal"

Cohesion: 0.29
Nodes (3): 2026-09-12 — PyPI packaging fix, lazy DB engine init & automated releases, AsyncSessionLocal(), get_engine()

### Community 30 - "weatherender/__init__.py"

Cohesion: 0.21
Nodes (3): run_migrations_offline(), run_migrations_online(), Base

### Community 31 - "Execution Steps"

Cohesion: 0.12
Nodes (15): 1. Initialize Convergence Context, 2. Load Artifacts (Progressive Disclosure), 3. Build the Intent Inventory, 4. Assess the Codebase and Classify Findings, 5. Assign Severity, 6. Present the In-Session Findings Summary, 7. Append Convergence Tasks (or report converged), 8. Provide Next Actions (Handoff) (+7 more)

### Community 32 - "Production / Demo"

Cohesion: 0.20
Nodes (9): Alembic / database errors, CLI, CLI requires DATABASE_URL even for a simple query, `docker compose up` fails / containers exit immediately, Local development, Redis connection refused, Report file not appearing, Still stuck? (+1 more)

### Community 33 - "attributes"

Cohesion: 0.12
Nodes (15): description, label, options, placeholder, value, body, attributes, id (+7 more)

### Community 34 - "dependabot-automerge.yml"

Cohesion: 0.12
Nodes (15): if, runs-on, steps, GH_TOKEN, PR_URL, jobs, automerge, name (+7 more)

### Community 35 - "Data Model: Android DTOs from `WeatherResponseV2`"

Cohesion: 0.13
Nodes (14): AttributionDto, Computed/Derived Fields (Android-side), ConditionDto, CurrentDto (from `data["current"]`), Data Model: Android DTOs from `WeatherResponseV2`, DayDto (from `forecastday[i].day`), ForecastDayDto (3 days), ForecastDto (from `data["forecast"]`) (+6 more)

### Community 36 - "Implementation Tasks: Android Weather Widgets & App"

Cohesion: 0.13
Nodes (14): Cross-Cutting & Verification, Implementation Tasks: Android Weather Widgets & App, Notes, Phase 10: US8 — Unit Toggle with DataStore Persistence (P3, Skippable) — COMPLETED, Phase 1: Setup, Phase 3: US1 — Current Weather Widget (Glance), Phase 4: US2 — 3-Day Forecast Widget (Glance), Phase 5: US5 — Widget Configuration (Compose Activity) (+6 more)

### Community 37 - "Accessibility"

Cohesion: 0.14
Nodes (14): Accessibility, API documentation, CLI, Commitment, Content and data, Contributing, Controls and language, Forms and errors (+6 more)

### Community 38 - "WeatherResponseV2"

Cohesion: 0.24
Nodes (11): 2026-08-25 — Pydantic v2 validation for `/api/v2/weather` & Docker fix, 2026-08-27 – Production Release v2.0.0 & FastAPI Migration, 2026-08-27 - Pydantic v2 Response Model for API v2, API Contract (Endpoints Consumed), Assumptions, Phase 2: Foundational Data Layer, ProjectAttributionResponse, SnowForecast (+3 more)

### Community 40 - "body"

Cohesion: 0.14
Nodes (13): description, label, placeholder, value, body, attributes, id, type (+5 more)

### Community 41 - "body"

Cohesion: 0.14
Nodes (13): description, label, placeholder, render, body, attributes, id, type (+5 more)

### Community 42 - "post_mortem.yml"

Cohesion: 0.14
Nodes (13): description, label, placeholder, body, attributes, id, type, validations (+5 more)

### Community 45 - "PULL_REQUEST_TEMPLATE.md"

Cohesion: 0.40
Nodes (4): Checklist, Related issue(s), Type of change, What & why

### Community 46 - "print_startup_banner"

Cohesion: 0.24
Nodes (4): print_startup_banner(), on_starting(), test_gunicorn_prints_startup_banner_once(), test_print_startup_banner()

### Community 47 - "Deployment Guide"

Cohesion: 0.17
Nodes (12): 1. Production Stack, 2. Database Setup (Supabase), 3. Cache Setup (Upstash), 4. Application Deployment (Render), 5. GitHub Container Registry, 6. Keeping the Free Tier Warm, 7. Rollback, 8. Local Development (+4 more)

### Community 48 - "Specification Quality Checklist: Android Weather Widgets"

Cohesion: 0.17
Nodes (10): Content Quality, Feature Readiness, Notes, Requirement Completeness, Specification Quality Checklist: Android Weather Widgets, Direct Python dependencies, External services and data sources, Project license boundary (+2 more)

### Community 49 - "Feature Specification: Android App with Main Screen and Widgets"

Cohesion: 0.17
Nodes (11): Acceptance Criteria, Architecture & Scope, Explicit Non-Goals, Feature Specification: Android App with Main Screen and Widgets, Functional Requirements, Key Entities, Measurable Outcomes, Module Inventory (+3 more)

### Community 50 - "speckit-plan/SKILL.md"

Cohesion: 0.18
Nodes (10): Completion Report, Done When, Key rules, Mandatory Post-Execution Hooks, Outline, Phase 0: Outline & Research, Phase 1: Design & Contracts, Phases (+2 more)

### Community 51 - "speckit-specify/SKILL.md"

Cohesion: 0.18
Nodes (10): Completion Report, Done When, For AI Generation, Mandatory Post-Execution Hooks, Outline, Pre-Execution Checks, Quick Guidelines, Section Requirements (+2 more)

### Community 52 - "speckit-tasks/SKILL.md"

Cohesion: 0.18
Nodes (10): Checklist Format (REQUIRED), Completion Report, Done When, Mandatory Post-Execution Hooks, Outline, Phase Structure, Pre-Execution Checks, Task Generation Rules (+2 more)

### Community 53 - "conftest.py"

Cohesion: 0.16
Nodes (8): upgrade(), upgrade(), 2026-08-31 — Fixed retry decorator ordering & test isolation for rate limiter, api_client(), db_session(), fake_weather_response(), reset_cache_client(), reset_limiter()

### Community 54 - "Snow Surface Condition Index (SSCI)"

Cohesion: 0.18
Nodes (9): Completed, Planned, Roadmap, Under consideration, Decision logic (simplified), Input parameters, Possible status values, Snow Surface Condition Index (SSCI) (+1 more)

### Community 55 - "canvas-design/SKILL.md"

Cohesion: 0.20
Nodes (9): CANVAS CREATION, DEDUCING THE SUBTLE REFERENCE, DESIGN PHILOSOPHY CREATION, ESSENTIAL PRINCIPLES, FINAL STEP, HOW TO GENERATE A VISUAL PHILOSOPHY, MULTI-PAGE OPTION, PHILOSOPHY EXAMPLES (+1 more)

### Community 56 - "Quick Start"

Cohesion: 0.20
Nodes (9): Design & Style Guidelines, Quick Start, Reference, Step 1: Initialize Project, Step 2: Develop Your Artifact, Step 3: Bundle to Single HTML File, Step 4: Share Artifact with User, Step 5: Testing/Visualizing the Artifact (Optional) (+1 more)

### Community 57 - "Contributing"

Cohesion: 0.20
Nodes (10): Before submitting a PR, Branch workflow, Code style, Commit conventions, Contributing, Local setup, Prerequisites, Reporting issues (+2 more)

### Community 58 - "hooks"

Cohesion: 0.20
Nodes (9): additional_dependencies, args, id, language_version, stages, repos, hooks, repo (+1 more)

### Community 59 - "Real Web Visual Effects (from `style.css`)"

Cohesion: 0.20
Nodes (9): Atmospheric Effects & Animations, Condition-Based Backgrounds (lines 109-175), Daily Gusts Fallback (from `app.py` lines 334-336), Hourly Table: 24-Hour Selection Logic (from `app.py` lines 252-281), Pseudo-element Colors per Condition (lines 136-175), Real Web Visual Effects (from `style.css`), Reduced Motion (lines 834-841), Research Findings: Web Visual Effects & Logic Parity (+1 more)

### Community 60 - "User Scenarios & Testing"

Cohesion: 0.20
Nodes (10): Edge Cases, User Scenarios & Testing, User Story 1 - View Current Weather Widget (Priority: P1), User Story 2 - View 3-Day Forecast Widget (Priority: P1), User Story 3 - Main App Screen (Priority: P1), User Story 4 - Visual Style Parity with Web UI (Priority: P2), User Story 5 - Widget Configuration (Priority: P2), User Story 6 - Ambient Animated Background (Priority: P3, Skippable) (+2 more)

### Community 61 - "Performance Testing"

Cohesion: 0.17
Nodes (12): Baseline (sync Gunicorn workers, 4 workers), Fix 1 — Switch to gevent workers, Fix 2 — psycogreen (patch psycopg2 for gevent), Historical Summary (pre-rate-limiting methodology), Load Test (Render) — Investigating a Bottleneck, Performance Testing, Rate-Limiting-Aware Re-run (Stress & Spike, v1 + v2), Running the tests (+4 more)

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

### Community 72 - "Contributor Covenant Code of Conduct"

Cohesion: 0.29
Nodes (7): Attribution, Contributor Covenant Code of Conduct, Enforcement, Enforcement Responsibilities, Our Pledge, Our Standards, Scope

### Community 73 - "Frequently Asked Questions"

Cohesion: 0.29
Nodes (6): API, Caching & Performance, Frequently Asked Questions, General, Installation & Local Development, Live Demo

### Community 74 - "Phase 2: Foundational Data Layer"

Cohesion: 0.29
Nodes (7): 2.1 API DTOs (`data/api/WeatherApiDto.kt`), 2.2 OkHttp Client (`data/api/ApiClient.kt`), 2.3 DataStore Preferences (`data/config/Preferences.kt`), 2.4 JsonFileCache (`data/cache/JsonFileCache.kt`), 2.5 Repository (`data/repository/WeatherRepository.kt`), 2.6 WorkManager Worker (`data/worker/WeatherRefreshWorker.kt`), Phase 2: Foundational Data Layer

### Community 75 - "speckit-constitution/SKILL.md"

Cohesion: 0.33
Nodes (5): Outline, Post-Execution Checks, Pre-Execution Checks, Scope Guard, User Input

### Community 76 - "speckit-taskstoissues/SKILL.md"

Cohesion: 0.33
Nodes (5): Deprecation Notice, Outline, Post-Execution Checks, Pre-Execution Checks, User Input

### Community 78 - "Releasing Weatherender"

Cohesion: 0.33
Nodes (5): Prerequisites, Release process, Releasing Weatherender, Rollback, Versioning policy

### Community 79 - "Security Policy"

Cohesion: 0.33
Nodes (6): How to Report, Reporting a Vulnerability, Response Timeline, Security Policy, Security Practices in Weatherender, Supported Versions

### Community 80 - "Trademarks and Project Names"

Cohesion: 0.33
Nodes (5): Allowed factual references, Project names, Requesting permission, Restricted use, Trademarks and Project Names

### Community 81 - "Arctic Frost"

Cohesion: 0.40
Nodes (4): Arctic Frost, Best Used For, Color Palette, Typography

### Community 82 - "Botanical Garden"

Cohesion: 0.40
Nodes (4): Best Used For, Botanical Garden, Color Palette, Typography

### Community 83 - "Desert Rose"

Cohesion: 0.40
Nodes (4): Best Used For, Color Palette, Desert Rose, Typography

### Community 84 - "Forest Canopy"

Cohesion: 0.40
Nodes (4): Best Used For, Color Palette, Forest Canopy, Typography

### Community 85 - "Golden Hour"

Cohesion: 0.40
Nodes (4): Best Used For, Color Palette, Golden Hour, Typography

### Community 86 - "Midnight Galaxy"

Cohesion: 0.40
Nodes (4): Best Used For, Color Palette, Midnight Galaxy, Typography

### Community 87 - "Modern Minimalist"

Cohesion: 0.40
Nodes (4): Best Used For, Color Palette, Modern Minimalist, Typography

### Community 88 - "Ocean Depths"

Cohesion: 0.40
Nodes (4): Best Used For, Color Palette, Ocean Depths, Typography

### Community 89 - "Sunset Boulevard"

Cohesion: 0.40
Nodes (4): Best Used For, Color Palette, Sunset Boulevard, Typography

### Community 90 - "Tech Innovation"

Cohesion: 0.40
Nodes (4): Best Used For, Color Palette, Tech Innovation, Typography

### Community 92 - "Project Governance"

Cohesion: 0.40
Nodes (5): Changes to this document, Conflict resolution, Decision making, Project Governance, Roles

### Community 93 - "Maintainers"

Cohesion: 0.40
Nodes (5): Becoming a Maintainer, Core Maintainers, Emeritus Maintainers, Maintainers, Responsibilities

### Community 94 - "Phase 10: US8 — Unit Toggle with DataStore Persistence (P3, Skippable)"

Cohesion: 0.40
Nodes (5): 10.1 `data/config/Preferences.kt` additions, 10.2 `ui/app/components/UnitToggleButton.kt`, 10.3 `ui/app/MainScreenViewModel` additions, 10.4 Widget Isolation, Phase 10: US8 — Unit Toggle with DataStore Persistence (P3, Skippable)

### Community 95 - "Phase 6: US3 — Main App Screen (Compose)"

Cohesion: 0.40
Nodes (5): 6.1 `ui/app/MainActivity.kt`, 6.2 `ui/app/MainScreenViewModel.kt`, 6.3 `ui/app/MainScreen.kt`, 6.4 `ui/app/components/` — Shared Compose Components, Phase 6: US3 — Main App Screen (Compose)

### Community 96 - "Phase 7: US4 — Visual Style Parity (Static)"

Cohesion: 0.40
Nodes (5): 7.1 `ui/theme/ConditionTheme.kt`, 7.2 `ui/theme/Gradients.kt`, 7.3 `ui/theme/Typography.kt`, 7.4 `ui/theme/CardStyles.kt`, Phase 7: US4 — Visual Style Parity (Static)

### Community 97 - "Phase 8: US6 — Ambient Background Orbs & Canvas Atmospheric Effects (P3, Skippable)"

Cohesion: 0.40
Nodes (5): 8.1 `ui/effects/AmbientOrbs.kt`, 8.2 `ui/effects/HeroOrb.kt`, 8.3 `ui/effects/AtmosphericEffects.kt`, 8.4 `ui/effects/FloatInAnimation.kt`, Phase 8: US6 — Ambient Background Orbs & Canvas Atmospheric Effects (P3, Skippable)

### Community 98 - "Adopters"

Cohesion: 0.50
Nodes (4): Adopters, How to be listed, License and support, Public adopters

### Community 100 - "Antitrust Policy"

Cohesion: 0.50
Nodes (4): Antitrust Policy, Handling concerns, Licensing and independence, Prohibited conduct

### Community 102 - "Phase 3: US1 — Current Weather Widget (Glance)"

Cohesion: 0.50
Nodes (4): 3.1 `ui/current/CurrentWidget.kt`, 3.2 `ui/current/CurrentWidgetContent.kt`, 3.3 `ui/current/CurrentWidgetTheme.kt`, Phase 3: US1 — Current Weather Widget (Glance)

### Community 103 - "Phase 5: US5 — Widget Configuration (Compose Activity)"

Cohesion: 0.50
Nodes (4): 5.1 `ui/config/WidgetConfigActivity.kt`, 5.2 `ui/config/WidgetConfigScreen.kt`, 5.3 Manifest Registration, Phase 5: US5 — Widget Configuration (Compose Activity)

### Community 104 - "Cross-Cutting Concerns"

Cohesion: 0.50
Nodes (4): Cross-Cutting Concerns, Error Handling, Offline Support, Rate Limiting

### Community 105 - "Support"

Cohesion: 0.50
Nodes (4): How to get support, Response time, Support, What is __not__ supported

### Community 107 - "Phase 4: US2 — 3-Day Forecast Widget (Glance)"

Cohesion: 0.67
Nodes (3): 4.1 `ui/forecast/ForecastWidget.kt`, 4.2 `ui/forecast/ForecastWidgetContent.kt`, Phase 4: US2 — 3-Day Forecast Widget (Glance)

### Community 108 - "Phase 9: US7 — 24-Hour Forecast Table (P3, Skippable)"

Cohesion: 0.67
Nodes (3): 9.1 `ui/app/components/HourlyForecastTable.kt`, 9.2 `ui/app/MainScreenViewModel` additions, Phase 9: US7 — 24-Hour Forecast Table (P3, Skippable)

### Community 122 - "Async API v2 Testing — A Counter-Intuitive Result (Historical, pre-rate-limiting methodology)"

Cohesion: 0.33
Nodes (6): Async API v2 Testing — A Counter-Intuitive Result (Historical, pre-rate-limiting methodology), Load Test v2 (Render) — Initial Run, Root Cause & Fix — Async Engine Pool Starvation (Partial Fix), Smoke Test v2 (Render) — Initial Run, Spike Test v2 (Local) — Initial Run, Stress Test v2 (Local) — Initial Run

### Community 123 - "Production / Demo"

Cohesion: 0.33
Nodes (6): 429 Too Many Requests, Cold starts (30–50 s), Database paused (Supabase), `/health` or `/api/v2/health` returns 503, Migrations not applied after deploy, Production / Demo

### Community 126 - "Authors"

Cohesion: 0.50
Nodes (4): Authors, Contributors, Copyright, Project author

## Knowledge Gaps

- __2 isolated node(s):__ `github.com/Weatherender-foundation/Weatherender`, `weatherender`
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 928 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- __27 thin communities (<3 nodes) omitted from report__ — run `graphify query` to explore isolated nodes.

## Suggested Questions

_Questions this graph is uniquely positioned to answer:_

- __Why does `WeatherResponseV2` connect `WeatherResponseV2` to `Implementation Plan: Android Weather Widgets & App`, `Data Model: Android DTOs from`WeatherResponseV2``, `Phase 2: Foundational Data Layer`, `Endpoints`, `API/main.py`, `get_weather_v2`?__
  _High betweenness centrality (0.085) - this node is a cross-community bridge._
- __Are the 13 inferred relationships involving `WeatherRequest` (e.g. with `2026-08-23 — DB writes, health check, Dockerization for`API/`` and `2026-09-12 — PyPI packaging fix, lazy DB engine init & automated releases`) actually correct?__
  _`WeatherRequest` has 13 INFERRED edges - model-reasoned connections that need verification._
- __What connects `github.com/Weatherender-foundation/Weatherender`, `weatherender` to the rest of the system?__
  _2 weakly-connected nodes found - possible documentation gaps or missing edges._
- __Should `patch` be split into smaller, more focused modules?__
  _Cohesion score 0.0649692712906058 - nodes in this community are weakly interconnected._
- __Why does `Changelog` connect `Changelog` to `patch`, `WeatherRequest`, `AsyncCacheService`, `TestCLI`, `WeatherResponseV2`, `Weatherender`, `README.md`, `app.py`, `conftest.py`, `CLI/main.py`, `AsyncSessionLocal`, `TestApiRoutes`?__
  _High betweenness centrality (0.067) - this node is a cross-community bridge._
- __Are the 13 inferred relationships involving `Config` (e.g. with `AsyncCacheService` and `get_engine()`) actually correct?__
  _`Config` has 13 INFERRED edges - model-reasoned connections that need verification._
- __Should `WeatherRequest` be split into smaller, more focused modules?__
  _Cohesion score 0.05858585858585859 - nodes in this community are weakly interconnected._
