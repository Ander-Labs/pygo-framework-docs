---
title: Welcome to PyGo
description: Welcome to the PyGo Framework documentation. PyGo is an ultralight Go+Python+HTMX monolithic framework with isomorphic DSL and 1:1 code generation.
---
import { Card, CardGrid } from '@astrojs/starlight/components';

# Welcome to PyGo Framework

**PyGo** is an ultralight, monolithic full-stack framework built on Go + Python + HTMX. It features an isomorphic `.pgo` DSL that mechanically generates 1:1 Python code (`gen_py`) and Go code (`gen_go`), with interop via MessagePack over Unix Domain Sockets (UDS).

## Core Philosophy

PyGo is built on a simple principle: **use only what is native to Go and Python stdlib**. Zero heavy frameworks, zero bloat. Just `net/http`, `database/sql`, and the Python standard library — combined with HTMX for server-driven UI.

## What's New in v1.0.0

The following critical features are now complete:

- **Enum Types** — Type-safe enums with compile-time validation
- **ForeignKey & JOINs** — Automatic JOIN generation and relationship handling
- **Array[T]** — Generic array types with full type safety
- **Map[K]V** — Generic map types with key-value type constraints
- **Optional** — Explicit nullability without `None` ambiguity
- **UUID / Email / DateTime** — Validated scalar types at compile time

## Roadmap

The following features are frozen until v1.0.0:

- Reportes PDF/Excel (PDF/Excel Reports)
- WebSockets
- i18n
- Observabilidad (Observability)
- Testing avanzado (Advanced Testing)
- Documentación profesional (Professional Documentation)
- Marketplace/Registry
- PyGo Cloud
- IDE Extensions
- File Upload
- Asset Pipeline

## Next Steps

<CardGrid stagger>
<Card title="Getting Started" icon="rocket" href="/guides/getting-started">
  Install PyGo and build your first full-stack application in under 5 minutes.
</Card>
<Card title="Installation" icon="package" href="/guides/installation">
  Full installation guide for all platforms.
</Card>
<Card title="Architecture" icon="globe" href="/guides/architecture">
  Understand how PyGo's Go+Python+HTMX monolith works.
</Card>
<Card title="Core Concepts" icon="document" href="/guides/core-concepts">
  Learn about the .pgo DSL, code generation, and MessagePack interop.
</Card>
</CardGrid>
