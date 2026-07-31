---
title: Getting Started with PyGo
description: Install PyGo and build your first full-stack application in under 5 minutes.
---

# Getting Started

This guide will help you set up PyGo and build your first application.

## Prerequisites

- **Go 1.22+** — for the Go runtime and native `net/http` server
- **Python 3.11+** — for the Python runtime and stdlib execution
- **pnpm 9+** — for package management

## Installation

### Option 1: From PyPI (Go runtime + Python transpiler)

```bash
pip install pygo-framework
```

### Option 2: From source (development)

```bash
git clone https://github.com/Ander-Labs/pygo-framework.git
cd pygo-framework
pnpm install
go build -o pygo ./cmd/pygo
```

## Create Your First Project

```bash
pygo init myapp
cd myapp
pygo serve
```

This creates a new PyGo project with the following structure:

```
myapp/
├── app.pgo        # Your isomorphic DSL entry point
├── models/        # Data models
├── routes/        # HTTP routes
└── views/         # HTMX templates
```

## Your First `.pgo` File

Create `app.pgo`:

```python
from pygo import App, route, render

app = App()

@route("/")
def index():
    return render("index", title="My App")

if __name__ == "__main__":
    app.run()
```

Then run:

```bash
pygo dev app.pgo --port 8080
```

Open [http://localhost:8080](http://localhost:8080) in your browser.

## What's Next?

- [Architecture Guide](/guides/architecture) — understand how PyGo works
- [Core Concepts](/guides/core-concepts) — learn the .pgo DSL
- [Features Reference](/features/enum) — explore typed DSL features
