# Contributing

Thank you for your interest in this project!
Below you'll find everything you need to know to become a contributor.

## Table of Contents

- [Prerequisites](#prerequisites)
- [Local setup](#local-setup)
- [Running tests](#running-tests)
- [Commit conventions](#commit-conventions)
- [Branch workflow](#branch-workflow)
- [Before submitting a PR](#before-submitting-a-pr)
- [Reporting issues](#reporting-issues)
- [Code style](#code-style)

## Prerequisites

Make sure you have the following installed locally:

- [Docker](https://www.docker.com/) and Docker Compose
- [Go 1.27+](https://go.dev/doc/install) for Go API v3 changes
- [golangci-lint v2](https://golangci-lint.run/) for Go linting
- Git

## Local setup

Follow the [Quick Start (Docker)](README.md#quick-start-docker) section in the README:

1. Clone the repo and set up your environment
2. Fill in `.env` based on `.env.example`
3. Start the stack
4. Open the app locally

For Go API v3 work, run the service without Docker or Python services:

```bash
go run ./cmd/weatherender-api
curl http://localhost:8003/healthz
```

## Running tests

Python tests require a dedicated test database and container.
See the [Running Tests](README.md#running-tests) section in the README for setup instructions.

Go tests need no external services:

```bash
go test -race -count=1 ./...
go test -race -count=1 -tags=integration ./...
go vet ./...
golangci-lint run ./...
```

## Commit conventions

This project follows [Conventional Commits](https://www.conventionalcommits.org/).

- Permitted types: `feat`, `fix`, `docs`, `style`, `refactor`, `perf`, `tests`, `chore`, `release`
- Write messages in English, in the imperative mood (e.g. `fix: resolve login bug`)
- Keep the first line under 50 characters, with no trailing period

## Branch workflow

1. Create a new branch from `main`, named `feature/...` or `fix/...`
2. Make your changes and commit them following the conventions above
3. Open a Pull Request against `main`
4. Once the PR is approved and merged, delete the branch

## Before submitting a PR

- [ ] All tests pass locally (`pytest -v`; for Go changes: unit tests, integration tests, and `golangci-lint`)
- [ ] New functionality is covered by tests
- [ ] CI is green
- [ ] Commit messages follow the conventions above

## Reporting issues

Found a bug or have a suggestion? Please open a [GitHub Issue](https://github.com/Weatherender-foundation/Weatherender/issues) with a clear description and, if applicable, steps to reproduce.

## Code style

This project uses pre-commit hooks for Ruff, Mypy, Markdownlint, and `golangci-lint`. Install and activate them locally:

```bash
pip install pre-commit
pre-commit install
pre-commit install --hook-type commit-msg
```

The first command installs the code-quality hooks; the second enables Conventional
Commit message validation. You can also run the code-quality hooks manually on
all files:

```bash
pre-commit run --all-files
```
