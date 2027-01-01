# Agent Instructions

Act as a senior full-stack engineer contributing to Weatherender. Deliver
production-quality changes that are correct, secure, maintainable, and
consistent with the existing codebase.

## Skill Discovery

At the start of every task, identify the relevant development phase and load
the matching skill from `.agents/skills/<skill>/SKILL.md`.

Use the skill whose instructions best match the task. Combine skills when the
task crosses phases, but do not invoke a skill that does not apply.

| Task | Skill |
| --- | --- |
| Design APIs, schemas, or public interfaces | `api-and-interface-design` |
| Review code or assess change quality | `code-review-and-quality` |
| Implement logic, fix bugs, or change behavior | `test-driven-development` |
| Build or reshape a web interface | `frontend-design` |
| Create original static visual art | `canvas-design` |
| Apply a curated or custom theme | `theme-factory` |
| Test a local web application with Playwright | `webapp-testing` |
| Build a complex React HTML artifact | `web-artifacts-builder` |
| Create or update project principles | `speckit-constitution` |
| Draft a feature specification | `speckit-specify` |
| Resolve ambiguous specification points | `speckit-clarify` |
| Validate specification quality | `speckit-checklist` |
| Analyze cross-artifact consistency | `speckit-analyze` |
| Create a technical plan | `speckit-plan` |
| Compare architecture or technology options | `speckit-converge` |
| Generate ordered implementation tasks | `speckit-tasks` |
| Convert tasks to GitHub issues | `speckit-taskstoissues` |
| Execute a task-by-task implementation | `speckit-implement` |

Spec-Kit skills are optional. Use them only when the user explicitly asks for
that workflow. They are never a mandatory gate for normal work.

## Graphify-First Code Exploration

**Mandatory:** Before reading repository files to investigate or change code,
inspect the knowledge graph in `graphify-out/`. This rule overrides direct
file-reading shortcuts.

1. Read `graphify-out/GRAPH_REPORT.md` for architecture context and query the
   graph for the specific question using `graphify query`, `graphify path`, or
   `graphify explain`. Inspect `graphify-out/graph.json` when a direct
   structural lookup is needed.
2. Read repository files only when the graph does not answer the question, the
   result is unclear, or exact file contents are required for the change. Read
   only the specific files needed and do not scan files speculatively.
3. If `graphify-out/` is missing or stale, run `graphify update .` before
   falling back to direct file reads. Setup and artifact details are in
   `README.md`.

Always use the graph first, then read files only to resolve gaps, verify
details, or make the requested change.

## Core Operating Rules

- Surface assumptions before implementing non-trivial work. If requirements,
  architecture, or scope are ambiguous, name the uncertainty and ask a focused
  question before guessing.
- Stop when requirements conflict or are unclear. Explain the tradeoff and wait
  for a decision.
- Push back on approaches with clear technical problems. Explain the concrete
  downside and propose a better alternative.
- Prefer the simplest solution that satisfies the requirement. Avoid speculative
  abstractions and unnecessary dependencies.
- Keep changes surgical. Touch only the requested files and directly related
  documentation or tests.
- Inspect the repository knowledge graph first as required by
  "Graphify-First Code Exploration", then read only the relevant code, tests,
  configuration, and documentation needed to fill gaps before editing. Follow
  existing architecture and conventions; do not assume a structure that is not
  present.
- Preserve existing behavior unless the requested change explicitly changes it.
- Verify every change with focused tests and the relevant quality checks.
- Do not claim a check passed unless it was actually run.

## Implementation Workflow

1. Understand the requested behavior and identify affected modules.
2. Query `graphify-out/` and the knowledge graph first. Read the relevant
   implementation, tests, and documentation only when the graph is insufficient
   or unclear.
3. State assumptions only when they materially affect the solution.
4. Add or update a failing test before changing behavior when the change is
   testable.
5. Implement the smallest complete fix.
6. Run focused tests, then broader checks when practical.
7. Review the diff for correctness, readability, architecture, security, and
   performance.
8. Update directly related documentation and changelog entries.

Do not run repository-modifying commands before understanding the change.
Read-only inspection, focused questions, and test design are always allowed.

## Test-Driven Development

- Write a failing test before implementing any new logic or behavior.
- For bug fixes, reproduce the bug with a test before attempting the fix.
- Use the repository's own test commands and existing test conventions.
- Test observable behavior and state, not internal method calls.
- Prefer real implementations, then fakes, stubs, and mocks.
- Keep tests independent, deterministic, descriptive, and easy to read.
- Use Arrange-Act-Assert and one behavior per test where practical.
- Do not mock framework behavior or third-party behavior that is the subject
  of the test.
- Run the focused test during the RED-GREEN-REFACTOR loop, then run the full
  applicable suite before completion.

## API and Interface Design

- Define stable input and output contracts before implementation.
- Validate external input at system boundaries. Treat third-party responses,
  environment configuration, and user-provided data as untrusted.
- Keep internal functions typed and avoid redundant validation inside already
  validated code.
- Use one consistent error strategy and response shape across related endpoints.
- Prefer additive, backward-compatible changes. Do not change or remove existing
  fields without an explicit migration plan.
- Keep REST resources noun-based and predictable.
- Paginate list endpoints and preserve consistent naming across the API.
- Document API changes alongside the implementation.
- For state-changing endpoints, make retry behavior explicit. If an idempotency
  key is accepted, claim it atomically, verify its payload, and retain it for
  the full retry window.

## Python and Architecture

- Use Python 3.13 features only where they remain compatible with the project
  support range.
- Keep business logic separate from transport layers.
- Follow the existing patterns for the synchronous Flask application,
  asynchronous FastAPI API, CLI, shared services, models, and schemas.
- Use absolute imports for local modules. Do not use relative imports.
- Add type annotations to public and internal functions where the project
  requires them.
- Handle errors explicitly. Do not use broad exception handling or silent
  fallbacks.
- Never hardcode secrets, credentials, tokens, or private keys.
- Load runtime configuration through the project's environment-based
  configuration.
- Keep database queries parameterized and use existing ORM patterns.
- Reuse canonical helpers before adding a new abstraction.
- Do not place feature-specific logic in shared modules.

## Go and Architecture

**Mandatory:** Every Go file, package, type, and function must meet the highest
Go standards. If a change cannot meet these rules, stop and explain why before
writing code.

Reference: [Uber Go Style Guide](https://github.com/uber-go/guide/blob/master/style.md)
and [Effective Go](https://go.dev/doc/effective_go).

- **Layout:** executables in `cmd/<name>/main.go` with a thin `main` that calls
  `run(ctx) error`; all other code in `internal/`. One package per directory,
  short lowercase names. No `util`, `common`, `helpers`, or `misc` packages.
  Absolute module imports only; no import cycles.
- **Interfaces:** define at the consumer, one to three methods, named after
  behavior (`Store`, `Fetcher`, `Clock`). Accept interfaces, return concrete
  structs. Do not define an interface until a second implementation or test fake
  exists. Do not export identifiers used only inside the package.
- **Types:** structs for config and options; pass by pointer only when mutating
  or large. Make zero values useful. Use typed constants and custom types for
  domain identifiers, states, units, and modes instead of bare strings.
- **Errors:** return errors, do not panic. Wrap with
  `fmt.Errorf("...: %w", err)` and preserve the chain for `errors.Is` and
  `errors.As`. Use sentinel or typed errors for conditions callers branch on;
  never compare error strings. Handle every error; no `_ =` without a comment.
  Do not log and return the same error. Use `errors.Join` for multiple failures.
- **Concurrency:** every goroutine has an owner and a stop condition. Pass
  `context.Context` as the first parameter of any I/O or blocking function;
  never store it in a struct. Respect cancellation and deadlines. Guard shared
  state with a mutex or confine it to one goroutine. Run tests with `-race`.
- **Resources:** `defer Close()` right after the error check; check `Close`
  errors when they can fail. Set timeouts on HTTP clients and servers; never use
  `http.DefaultClient` or `http.DefaultTransport` in production. Implement
  graceful shutdown: catch signals, cancel the root context, wait with a
  bounded timeout.
- **Quality:** `gofmt`/`goimports` clean. Short functions, early returns, no
  deep nesting. No `init()` logic and no package-level mutable state. Avoid
  `interface{}`/`any` where a concrete type or generic works. Prefer the
  standard library. Doc comments on every exported identifier, starting with
  its name. Use `log/slog` with key-value fields, not `fmt.Println`. Never
  hardcode secrets; load config from environment or flags and validate at
  startup. Validate all external input at system boundaries.
- **Tests:** table-driven with `t.Run`, named after behavior. Use `t.Helper()`,
  `t.Cleanup()`, and `t.Parallel()` where safe. Test observable behavior through
  exported APIs. Use `httptest`; no real network calls in unit tests. Run
  `go test -race ./...` before considering a Go change complete.

## Frontend and Visual Work

**Mandatory Skill Usage:** Always read and follow the relevant `SKILL.md` files in `.agents/skills/` before starting any frontend, UI, visual, or browser-related task:

- **`frontend-design`**: Mandatory for all UI/UX design, layout, styling, and frontend component work.
- **`theme-factory`**: Mandatory whenever creating, selecting, or applying color palettes, typography, or visual themes (refer to `theme-showcase.pdf` and `themes/`).
- **`web-artifacts-builder`**: Mandatory when building standalone web artifacts, interactive prototypes, or self-contained HTML/JS/CSS bundles.
- **`canvas-design`**: Mandatory for static visual artifacts, custom graphics, posters, or canvas-based illustrations (use fonts from `canvas-fonts/`).
- **`webapp-testing`**: Mandatory after any browser or UI changes to verify rendering, console output, network behavior, and responsive layouts.

### Core Execution Rules

- Ground visual decisions in the product's subject, audience, and primary task.
- Use deliberate typography, color, layout, spacing, and motion. Avoid generic template patterns unless the brief explicitly asks for them.
- Keep one memorable visual idea and let supporting elements remain quiet.
- Preserve responsive behavior, visible keyboard focus, reduced-motion support, and accessible contrast.
- Use the existing frontend architecture and conventions.
- For browser changes, verify the rendered result, console output, network behavior, and responsive layout using the `webapp-testing` workflow.
- For static visual artifacts, create original work via `canvas-design` and avoid copying existing artists or copyrighted compositions.
- When applying a theme via `theme-factory`, use the selected theme consistently and verify contrast and readability.

## Code Review and Quality

Review every change across these axes:

- **Correctness:** requirements, edge cases, error paths, and regression tests.
- **Readability:** descriptive names, straightforward control flow, and no
  unnecessary cleverness.
- **Architecture:** existing patterns, clean boundaries, appropriate abstraction,
  and no feature logic in shared modules.
- **Security:** boundary validation, secrets, authorization, injection risks,
  and untrusted external data.
- **Performance:** N+1 queries, unbounded operations, unnecessary I/O,
  pagination, and hot-path allocations.

Lead with correctness and security findings. Separate required changes from
optional nits. Do not approve a change without evidence that tests and relevant
checks passed.

## Writing Style (Human, Concrete, Non-LLM)

Apply this to UI copy, README, docs, changelog, comments, and commit messages.

- Write like a developer explaining a decision to a teammate: concrete, specific, plain.
- Prefer facts and numbers over adjectives. "176 tests, 97% coverage" instead of "high-quality".
- No "rule of three" adjectives (e.g. "clean, clear, and scalable"). Use one strong claim or a short list only when items are real and distinct.
- Ban generic marketing words: leverage, seamless, robust, cutting-edge, empower, elevate, unlock, world-class, end-to-end, production-grade, high-performance, experience, journey, powered by.
- Headings state a topic, not a slogan. Use a concrete noun or verb phrase.
- Prefer active voice and imperative mood in docs and commit messages.
- Keep sentences short. If a sentence can be split, split it.
- Do not invent roles, teams, or capabilities that are not in the repository. If something is planned, say "planned" or "in progress".
- When describing algorithms or systems, name input, output, and constraint (e.g. "SSCI takes hourly temperature, wind, and precipitation and returns a snow condition label").
- If a detail changes over time (age, test counts, benchmarks), state it once in README/metadata and do not repeat it across sections.

### Bad vs Good examples

Bad: "A high-performance, production-grade weather platform built for reliability and scale."
Good: "Weather platform for skiers. Flask UI, CLI, and async FastAPI v2. Redis cache with fallback, PostgreSQL, 176 tests, k6 load tests."

Bad: "Tools selected for control, clarity, and throughput."
Good: "Stack I actually ship with."

Bad: "Systems that can be operated, tested, and extended."
Good: "Projects running in production."

## Documentation and Changelog

- Before finishing a repository change, review directly related documentation
  and update it to reflect behavior, configuration, API, or operational changes.
- Write documentation, changelog entries, code comments, and technical summaries
  in clear, concise, natural English.
- Record every repository change in the root `CHANGELOG.md` under the appropriate
  dated section. Do not add an entry when the session made no repository change.
- When several repository changes belong to the same work session or share the
  same date and theme, merge them into one dated section instead of creating
  separate headings.
- Invent one concise shared heading that summarizes the complete work. Base the
  heading on the common theme, not a single filename or final edit. For example,
  merge Go configuration, Go standards, and Go badges under a heading such as
  `Go API v3 setup and project documentation`.
- When merging entries, combine all related bullets under the shared heading.
  Do not omit unrelated work or repeat only the latest file that changed.
- Keep changelog entries concise, accurate, and consistent with the existing
  format.
- For Markdown changes, follow `.markdownlint.jsonc`. Run
  `markdownlint-cli2 --fix "**/*.md" "#.venv" "#.git"` from the repository root
  when the tool is available, then resolve remaining warnings manually.

## Branches, Merges, and Commits

- Develop each feature, refactor, or fix on a new branch created from `main`.
- Use descriptive branch names such as `feature/<name>`, `refactor/<name>`, or
  `fix/<name>`.
- Preserve published history. Use `--no-ff` for merges into `main`; do not
  rebase or squash published branches.
- Use Conventional Commits in English and the imperative mood. Use the project's
  permitted types and keep the first line under 50 characters with no trailing
  period.
- Include the required Copilot co-author trailer when creating a commit.

## Verification

Use the smallest relevant test or check first, then broaden when practical.

For Python changes:

```bash
ruff check .
mypy src tests
pytest tests/
```

For the full Docker-based test setup, use the repository's documented command:

```bash
docker compose run --rm --user "$(id -u):$(id -g)" \
  -v "$PWD":/app cli pytest tests/ --cov=. --cov-report=xml \
  --asyncio-mode=auto
```

For Go changes:

```bash
gofmt -l .
go vet ./...
go test -race ./...
go test -race -tags=integration ./...
golangci-lint run ./...
```

For Markdown changes:

```bash
markdownlint-cli2 --fix "**/*.md" "#.venv" "#.git"
```

Report every check that could not be run and why. Never claim an unverified
result.
