---
title: CLI Reference
description: Full reference for the PyGo CLI commands.
---

# CLI Reference

The PyGo CLI (`pygo`) provides commands for project management, code generation, and running the server.

## Commands

### `pygo new`

Create a new PyGo project.

```bash
pygo new <project-name>
```

Creates a new project with the standard PyGo structure:

```
myapp/
├── app/
│   ├── web/        # .pgo DSL files (models, handlers, routes)
│   ├── templates/  # HTML templates (HTMX)
│   ├── core/       # Python runtime modules
│   └── pygo.toml   # Project configuration
├── install.sh      # Python dependencies installer
└── README.md
```

### `pygo dev`

Start the development server with hot reload.

```bash
pygo dev
```

Transpiles `.pgo` files and starts the supervisor + HTTP server.

### `pygo gen`

Transpile `.pgo` files into `gen_py.py` and `gen_go.go`.

```bash
pygo gen web/app.pgo
```

Or transpile all `.pgo` files in the project:

```bash
pygo gen
```

### `pygo build`

Build the project for production.

```bash
pygo build --embed-python
```

**Flags:**
- `--embed-python` — Bundle with PyOxidizer for single-binary deployment

### `pygo test`

Run tests.

```bash
pygo test -v
```

## Configuration

PyGo reads `pygo.toml` from the project root:

```toml
# pygo.toml
dsl_version = "0.0.1"
name = "myapp"

[server]
host = "127.0.0.1"
port = 8080

[python]
interpreter = "python3"
module = "app.py"
```

## Repository

GitHub: https://github.com/Ander-Labs/pygo
