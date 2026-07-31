---
title: Welcome to PyGo
description: Welcome to the PyGo Framework documentation. PyGo is an ultralight Go+Python+HTMX monolithic framework with isomorphic DSL and 1:1 code generation.
---
import { Card, CardGrid } from '@astrojs/starlight/components';

# Welcome to PyGo Framework

**PyGo** is an ultralight, monolithic full-stack framework built on Go + Python + HTMX. It features an isomorphic `.pgo` DSL that generates 1:1 Python code (`gen_py.py`) and mechanical Go code (`gen_go.go`), with interop via MessagePack over Unix Domain Sockets (UDS).

## Core Philosophy

PyGo is built on a simple principle: **use only what is native to Go and Python stdlib**. Zero heavy frameworks, zero bloat. Just `net/http`, `database/sql`, and the Python standard library — combined with HTMX for server-driven UI.

## v1.0.0 — Status

The framework is **v1.0.0 stable** with the following critical features complete:

- **Enum Types**: Type-safe enums with compile-time validation
- **ForeignKey & JOINs**: Automatic JOIN generation and relationship handling
- **Array[T]**: Generic array types with full type safety
- **Map[K]V**: Generic map types with key-value type constraints
- **Optional**: Explicit nullability (`String?` syntax)
- **UUID / Email / DateTime / URL / Phone / Decimal**: Validated scalar types

## Project Structure

```
pygo-framework/
├── cli/              # CLI: new, dev, gen, build, test
├── core/
│   ├── transpiler/   # Parser, lexer, AST, generators
│   └── runtime/      # Python runtime (db, validators, jobs)
├── cmd/pygo/         # Entry point
├── examples/         # hello-world, blog
└── templates/        # Project scaffolding
```

## What's Included

<Card title="PyGo Framework" icon="open-book">
  Full-stack monolithic framework with Go backend (net/http + database/sql) and Python runtime, communicating via MessagePack over UDS.
</Card>

## Next Steps

<CardGrid stagger>
<Card title="Getting Started" icon="rocket" href="/guides/getting-started">
  Install PyGo and build your first app in under 5 minutes.
</Card>
<Card title="Architecture Guide" icon="globe" href="/guides/architecture">
  Understand how PyGo's Go+Python+HTMX monolith works.
</Card>
<Card title="Feature Reference" icon="document" href="/features/enum">
  Explore PyGo's typed DSL, transpiler, and code generation pipeline.
</Card>
<Card title="API Reference" icon="setting" href="/reference/cli">
  Full CLI, runtime, and transpiler API documentation.
</Card>
</CardGrid>
