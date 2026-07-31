---
title: Installation Guide
description: Full installation guide for PyGo Framework on all platforms.
---

# Installation

## System Requirements

| Component | Minimum Version |
|-----------|----------------|
| Go        | 1.22+          |
| Python    | 3.10+          |
| OS        | Linux, macOS  |

> **Note:** PyGo does NOT require pnpm, npm, or Node.js. It uses Go and Python natively.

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

## Install Python

### Linux (Ubuntu/Debian)

```bash
sudo apt install python3 python3-venv python3-pip
```

### macOS

```bash
brew install python@3.11
```

## Install PyGo

### Option 1: Universal Installer (Recommended)

```bash
curl -fsSL https://pygo.dev/install.sh | bash
export PATH="$HOME/.local/bin:$PATH"
```

This installs from GitHub releases: `Ander-Labs/pygo`.

### Option 2: From Source

```bash
git clone https://github.com/Ander-Labs/pygo.git
cd pygo
go build -o pygo ./cmd/pygo
sudo mv pygo /usr/local/bin/
```

### Option 3: From GitHub Releases (when available)

```bash
# Download the latest release
curl -L https://github.com/Ander-Labs/pygo/releases/latest/download/pygo-linux-amd64 -o /usr/local/bin/pygo
chmod +x /usr/local/bin/pygo
```

> **Note:** PyPI package (`pip install pygo-framework`) is not yet available. Use source installation for now.

## Project Setup

After installing PyGo globally, create a new project:

```bash
pygo new myapp
cd myapp
./install.sh  # Installs Python dependencies in venv
```

## Verify Installation

```bash
pygo version
```

Expected output:

```
PyGo Framework v1.0.0
Go runtime: go1.22+
Python runtime: 3.10+
```

## Next Steps

- [Getting Started Guide](/guides/getting-started)
- [Architecture Overview](/guides/architecture)
