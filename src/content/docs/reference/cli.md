---
title: CLI Reference
description: PyGo Framework command-line interface reference (v2.2.4).
---

# PyGo CLI Reference

The `pygo` CLI manages your project end to end: scaffolding, development server,
build, tests, migrations, docs, and self-update.

```bash
pygo [command] [arguments]
```

## Global behavior

- Run `pygo` with no arguments to print the banner and the command list.
- The CLI reads `pygo.toml` from the current directory when running project commands
  (`dev`, `build`, `test`, `migrate`, `seed`, `fmt`, `lint`, `docs`, `info`, `doctor`).

## Commands

### `pygo new <project-name>`

Scaffold a new PyGo project (Go web layer + Python domain layer).

```bash
pygo new myapp
cd myapp
pygo dev
```

### `pygo dev`

Start the development server with hot reload. A Go supervisor boots the Python
runtime over a local Unix Domain Socket (UDS) and serves HTTP.

```bash
pygo dev
```

| Flag | Description | Default |
|------|-------------|---------|
| `--port` / `-p` | Server port | `8080` |
| `--host` | Bind address | `127.0.0.1` |

### `pygo build`

Build for production.

```bash
# Single binary with the Python runtime embedded
pygo build --embed-python

# Go binary only (Python runs alongside via UDS)
pygo build
```

| Flag | Description |
|------|-------------|
| `--embed-python` | Bundle the Python interpreter/runtime into one binary |
| `--output` / `-o` | Output path for the binary |

### `pygo test [module]`

Run tests for the whole project or a specific module.

```bash
pygo test
pygo test core
```

### `pygo run <task>`

Execute a task from the `tasks/` directory.

```bash
pygo run seed_users
```

### `pygo migrate up | down | status`

Run pending migrations, roll back the last migration, or show migration status.

```bash
pygo migrate up
pygo migrate status
```

### `pygo seed`

Execute database seeders.

### `pygo fmt`

Format Go and Python code in the project.

### `pygo lint`

Validate project structure and code (entrypoints, module layout, `pygo.toml`).

### `pygo docs`

Generate project documentation.

### `pygo version`

Print the CLI version (e.g. `pygo v2.2.4-native`).

### `pygo upgrade`

Update the CLI to the latest GitHub release.

- Resolves the latest tag via the GitHub API.
- Downloads the raw binary `pygo-v{version}-{os}-{arch}` (+ `.exe` on Windows).
- Verifies it against `checksums.txt` (SHA-256) when published.
- Installs it in place (overwrites the current executable).

```bash
pygo upgrade            # latest
pygo upgrade v2.2.4     # specific version
```

:::tip
If you are inside a git checkout of the framework, `pygo upgrade` prefers a
`git pull origin main` + local rebuild over the binary download.
:::

### `pygo module install | list | search | remove | update`

Manage modules from the registry.

```bash
pygo module install pygo-i18n
pygo module list
pygo module search auth
pygo module update pygo-i18n
pygo module remove pygo-i18n
```

### `pygo info`

Show project information (name, version, modules, entrypoints).

### `pygo doctor`

Diagnose project health (Go/Python availability, socket, config, module wiring).

## Installation of the CLI itself

The CLI is distributed as a raw binary per OS/arch. The fastest install:

```bash
curl -sL https://raw.githubusercontent.com/PyGo-Labs/pygo-framework/main/install.sh | bash
```

Environment variables:

| Variable | Description | Default |
|----------|-------------|---------|
| `PYGO_VERSION` | Version to install (e.g. `v2.2.4`, `latest`) | `latest` |
| `PYGO_INSTALL_DIR` | Install directory | `~/.local/bin` |
