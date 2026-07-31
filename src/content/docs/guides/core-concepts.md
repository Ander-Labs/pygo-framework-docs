---
title: Core Concepts
description: Learn about PyGo's .pgo DSL, code generation, and MessagePack interop.
---

# Core Concepts

This guide covers the fundamental concepts of PyGo: the `.pgo` DSL, code generation pipeline, and Go↔Python interop.

## The `.pgo` DSL

PyGo uses a `.pgo` file as the single source of truth. The DSL is **isomorphic to Python** — meaning:

- `gen_py`: Generates 1:1 Python code (identical syntax and semantics)
- `gen_go`: Mechanically generates Go code (deterministic translation)

Example `.pgo` file:

```python
from pygo import App, route, model, field
from uuid import UUID

app = App()

@model
class User:
    id: UUID
    name: str
    email: str
    is_active: bool

@route("/")
def index():
    users = User.all()
    return users

if __name__ == "__main__":
    app.run(port=8080)
```

## Code Generation Pipeline

```
1. Write .pgo file
   ↓
2. AST Visitor parses into Python AST
   ↓
3. gen_py — 1:1 Python output
   ↓
4. gen_go — Mechanical Go output
   ↓
5. Go runtime serves HTTP via net/http
   ↓
6. Python runtime executes logic via stdlib
   (interoperates via MessagePack + UDS)
```

### gen_py: 1:1 Python Output

The `.pgo` file is valid Python. `gen_py` produces **identical** Python code — no transformations needed. This means your IDE, linters, and type checkers all work out of the box.

### gen_go: Mechanical Go Output

The `gen_go` step mechanically translates the `.pgo` AST into Go code. This translation is **not heuristic** — it follows deterministic rules:

- Python `str` → Go `string`
- Python `int` → Go `int`
- Python `UUID` → Go `uuid.UUID`
- Python `class` → Go `struct`
- Python `def` → Go `func`

## MessagePack + UDS Interop

The Go runtime and Python runtime communicate via **MessagePack over Unix Domain Sockets (UDS)**:

```
Go (net/http handler)
  → MessagePack encode
  → Write to UDS socket
  → Python reads from UDS socket
  → MessagePack decode
  → Execute business logic (stdlib only)
  → Return result via UDS → Go → HTTP response
```

Benefits:

- **Performance**: Binary protocol, no JSON overhead
- **Security**: Unix sockets, no network exposure
- **Simplicity**: Standard Go `database/sql`-style interface for Python calls

## Type System

PyGo extends Python's type system with compile-time validated types:

| PyGo Type       | Python Equivalent    | Go Equivalent         |
|-----------------|---------------------|----------------------|
| `UUID`          | `uuid.UUID`         | `uuid.UUID`          |
| `Email`         | `str` (validated)   | `string` (validated) |
| `DateTime`      | `datetime.datetime` | `time.Time`          |
| `Array[T]`      | `list[T]`           | `[]T`                |
| `Map[K, V]`     | `dict[K, V]`        | `map[K]V`            |
| `Optional[T]`   | `T | None`          | `*T`                 |
| `Enum`          | `enum.Enum`         | `type ... int`       |

## Next Steps

- [Architecture Guide](/guides/architecture)
- [Installation Guide](/guides/installation)
- [Feature: Enum Types](/features/enum)
