---
title: Installation Guide
description: Full installation guide for PyGo Framework on all platforms.
---

# Installation

## System Requirements

| Component | Minimum Version |
|-----------|----------------|
| Go        | 1.22+          |
| Python    | 3.11+          |
| pnpm      | 9+             |
| OS        | Linux, macOS, Windows |

## Install Go

### Linux (Ubuntu/Debian)

```bash
sudo apt update
sudo apt install golang-go
```

### macOS

```bash
brew install go
```

### Windows

Download from [go.dev/dl](https://go.dev/dl/).

## Install Python

### Linux (Ubuntu/Debian)

```bash
sudo apt install python3 python3-pip
```

### macOS

```bash
brew install python@3.11
```

### Windows

Download from [python.org](https://www.python.org/downloads/).

## Install pnpm

```bash
# Using npm (if installed)
npm install -g pnpm

# Using corepack (recommended)
corepack enable
corepack prepare pnpm@latest --activate
```

## Install PyGo

### From PyPI

```bash
pip install pygo-framework
```

### From Source

```bash
git clone https://github.com/Ander-Labs/pygo-framework.git
cd pygo-framework
go install ./cmd/pygo@latest
```

## Verify Installation

```bash
pygo version
```

Expected output:

```
PyGo Framework v1.0.0
Go runtime: go1.22.x
Python runtime: 3.11.x
```

## Next Steps

- [Getting Started Guide](/guides/getting-started)
- [Architecture Overview](/guides/architecture)
