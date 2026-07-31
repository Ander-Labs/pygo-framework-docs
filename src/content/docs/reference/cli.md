---
title: CLI Reference
description: Full reference for the PyGo CLI commands.
---

# CLI Reference

The PyGo CLI (`pygo`) provides commands for project management, code generation, and running the server.

## Commands

### `pygo init`

Create a new PyGo project.

```bash
pygo init <project-name>
```

**Flags:**
- `--template <template>` — Template to use (default: `default`)
- `--go-module <path>` — Go module path (default: `github.com/user/project-name`)

### `pygo dev`

Start the development server with hot reload.

```bash
pygo dev [file.pgo] [options]
```

**Flags:**
- `--port <number>` — Port to listen on (default: `8080`)
- `--host <address>` — Host address to bind (default: `localhost`)
- `--watch` — Watch for file changes and rebuild (default: `true`)

### `pygo build`

Build the project for production.

```bash
pygo build [file.pgo] [options]
```

**Flags:**
- `--output <path>` — Output directory (default: `./dist`)
- `--go-output <path>` — Go binary output path (default: `./dist/server`)
- `--pyoxidizer` — Bundle with PyOxidizer for single-binary deployment

### `pygo serve`

Run the production server.

```bash
pygo serve [options]
```

**Flags:**
- `--port <number>` — Port to listen on (default: `8080`)
- `--host <address>` — Host address to bind (default: `0.0.0.0`)
- `--workers <number>` — Number of Go workers (default: `GOMAXPROCS`)

### `pygo gen-py`

Generate Python code from `.pgo` files.

```bash
pygo gen-py <file.pgo> --output <dir>
```

### `pygo gen-go`

Generate Go code from `.pgo` files.

```bash
pygo gen-go <file.pgo> --output <dir>
```

### `pygo transpile`

Run both Python and Go code generation.

```bash
pygo transpile <file.pgo> --py-output <dir> --go-output <dir>
```

### `pygo version`

Print the current version of PyGo.

```bash
pygo version
```

**Output:**
```
PyGo Framework v1.0.0
Go runtime: go1.22.x
Python runtime: 3.11.x
```

### `pygo help`

Show help for any command.

```bash
pygo help [command]
```

## Global Flags

These flags can be passed to any command:

- `--verbose` / `-v` — Enable verbose logging
- `--quiet` / `-q` — Suppress all output except errors
- `--config <path>` — Path to `pygo.yaml` config file (default: `./pygo.yaml`)
- `--no-color` — Disable colored output

## Configuration File

PyGo reads `pygo.yaml` from the project root:

```yaml
# pygo.yaml
project:
  name: "myapp"
  version: "1.0.0"

go:
  module: "github.com/user/myapp"
  version: "1.22"

python:
  version: "3.11"
  path: "/usr/bin/python3"

server:
  port: 8080
  host: "0.0.0.0"

database:
  driver: "sqlite"
  dsn: "file:app.db?mode=rw&cache=shared"
```
