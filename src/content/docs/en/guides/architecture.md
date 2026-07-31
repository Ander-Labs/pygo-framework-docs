---
title: PyGo Architecture
description: Understand how PyGo's Go+Python+HTMX monolithic framework works under the hood.
---

# Architecture

PyGo is a **monolithic full-stack framework** that combines the performance of Go with the flexibility of Python, all behind a unified isomorphic DSL.

## Architecture Overview

```
┌─────────────────────────────────────────────────────┐
│                    Client Browser                    │
│  (HTMX-driven UI, no client-side JS framework)       │
└──────────────┬──────────────────────────────────────┘
               │ HTTP (net/http)
┌──────────────▼──────────────────────────────────────┐
│               Go Runtime (net/http server)           │
│  - Native HTTP server (no Gin, no Echo)              │
│  - database/sql for SQL drivers                      │
│  - MessagePack encoder/decoder                       │
│  - Unix Domain Socket (UDS) client                   │
└──────────────┬──────────────────────────────────────┘
               │ MessagePack over UDS
┌──────────────▼──────────────────────────────────────┐
│              Python Runtime (interpreter)            │
│  - Python stdlib only (no Django, no Flask)          │
│  - gen_py: 1:1 Python code from .pgo DSL             │
│  - gen_go: Mechanical Go code from .pgo DSL          │
│  - AST visitor for transpilation                     │
└──────────────┬──────────────────────────────────────┘
               │ Database queries (database/sql)
┌──────────────▼──────────────────────────────────────┐
│               Database (PostgreSQL/SQLite)           │
│  - Standard SQL with automatic JOIN generation       │
│  - ForeignKey relationship handling                   │
└─────────────────────────────────────────────────────┘
```

## Key Components

### 1. `.pgo` DSL

The `.pgo` file is the single source of truth. It is isomorphic to Python — meaning the syntax maps 1:1 to Python code (`gen_py`) and is mechanically transpiled to Go (`gen_go`).

### 2. AST Visitor (Transpiler)

The transpiler uses a Python AST visitor to:

1. Parse the `.pgo` file into a Python AST
2. Generate 1:1 Python code (`gen_py`)
3. Mechanically generate Go code (`gen_go`)

### 3. Go Runtime

- Serves HTTP requests via `net/http` (native, no external router)
- Manages database connections via `database/sql` (native)
- Communicates with Python via **MessagePack over UDS**

### 4. Python Runtime

- Executes the generated `gen_py` code
- Handles business logic, validation, and type conversion
- Uses **only Python stdlib** — no heavy frameworks

## Design Principles

1. **Zero heavy frameworks**: Go uses `net/http` + `database/sql`; Python uses stdlib only.
2. **1:1 isomorphism**: The `.pgo` DSL maps directly to Python and is mechanically converted to Go.
3. **MessagePack + UDS interop**: Go and Python communicate efficiently via binary protocol over Unix sockets.
4. **HTMX-first UI**: Server-driven HTML with HTMX — no React, Vue, or Svelte.
5. **Ultra-light devx**: Minimal setup, fast iteration, type-safe from end to end.

## Production Deployment

For production, PyGo supports:

- **PyOxidizer**: Bundles the Python runtime into a single Go binary
- **Single binary deploy**: One executable with embedded Python interpreter

## Next Steps

- [Core Concepts](/guides/core-concepts)
- [Features Reference](/features/enum)
- [Runtime API](/reference/runtime-api)
