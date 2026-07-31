---
title: Configuration
description: PyGo configuration file reference (pygo.yaml).
---

# Configuration

PyGo projects are configured using a `pygo.yaml` file in the project root.

## Full Configuration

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
  read_timeout: "30s"
  write_timeout: "30s"
  idle_timeout: "120s"

database:
  driver: "sqlite"
  dsn: "file:app.db?mode=rw&cache=shared"
  max_open_conns: 25
  max_idle_conns: 25
  conn_max_lifetime: "1h"

transpiler:
  output_dir: "./gen"
  py_output_dir: "./pygo_py"
  go_output_dir: "./pygo_go"
  verbose: false

logging:
  level: "info"
  format: "json"
  output: "stdout"
```

## Sections

### `project`

| Field    | Type   | Default    | Description           |
|----------|--------|------------|-----------------------|
| `name`   | string | —          | Project name          |
| `version`| string | `0.0.1`    | Semantic version      |

### `go`

| Field     | Type   | Default          | Description                |
|-----------|--------|------------------|----------------------------|
| `module`  | string | auto-generated   | Go module path             |
| `version` | string | —                | Minimum Go version         |

### `python`

| Field     | Type   | Default  | Description                |
|-----------|--------|----------|----------------------------|
| `version` | string | —        | Minimum Python version     |
| `path`    | string | auto-detected | Path to Python binary   |

### `server`

| Field           | Type   | Default   | Description                |
|-----------------|--------|-----------|----------------------------|
| `port`          | int    | `8080`    | HTTP server port          |
| `host`          | string | `localhost`| Bind address             |
| `read_timeout`  | string | `30s`     | Maximum read timeout      |
| `write_timeout` | string | `30s`     | Maximum write timeout     |
| `idle_timeout`  | string | `120s`    | Maximum idle timeout      |

### `database`

| Field            | Type   | Default              | Description                  |
|------------------|--------|----------------------|------------------------------|
| `driver`         | string | `sqlite`             | Database driver (`sqlite`, `postgres`, `mysql`) |
| `dsn`            | string | `file:app.db`        | Data source name             |
| `max_open_conns` | int    | `25`                 | Max open connections         |
| `max_idle_conns` | int    | `25`                 | Max idle connections         |
| `conn_max_lifetime` | string | `1h`             | Connection max lifetime      |

### `transpiler`

| Field          | Type   | Default   | Description                  |
|----------------|--------|-----------|------------------------------|
| `output_dir`   | string | `./gen`   | Base output directory        |
| `py_output_dir`| string | `./pygo_py` | Python output directory   |
| `go_output_dir`| string | `./pygo_go` | Go output directory       |
| `verbose`      | bool   | `false`   | Verbose transpiler logging   |

### `logging`

| Field    | Type   | Default  | Description              |
|----------|--------|----------|--------------------------|
| `level`  | string | `info`   | Log level (`debug`, `info`, `warn`, `error`) |
| `format` | string | `json`   | Log format (`json`, `text`) |
| `output` | string | `stdout` | Log output (`stdout`, `stderr`) |

## Environment Variables

All configuration values can be overridden using environment variables with the `PYGO_` prefix:

```bash
export PYGO_SERVER_PORT=9090
export PYGO_DATABASE_DRIVER=postgres
export PYGO_DATABASE_DSN="postgres://user:pass@localhost:5432/mydb"
```

## Example: PostgreSQL

```yaml
database:
  driver: "postgres"
  dsn: "postgres://user:pass@localhost:5432/myapp?sslmode=disable"
  max_open_conns: 100
  max_idle_conns: 50
```

## Example: MySQL

```yaml
database:
  driver: "mysql"
  dsn: "user:password@tcp(localhost:3306)/myapp?parseTime=true"
```
