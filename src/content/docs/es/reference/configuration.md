---
title: Configuración
description: Referencia del archivo de configuración de PyGo (pygo.yaml).
---

# Configuración

Los proyectos de PyGo se configuran usando un archivo `pygo.yaml` en la raíz del proyecto.

## Configuración Completa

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

## Secciones

### `project`

| Campo    | Tipo   | Predeterminado | Descripción          |
|----------|--------|----------------|----------------------|
| `name`   | string | —              | Nombre del proyecto  |
| `version`| string | `0.0.1`        | Versión semántica    |

### `go`

| Campo     | Tipo   | Predeterminada   | Descripción              |
|-----------|--------|------------------|--------------------------|
| `module`  | string | auto-generada    | Ruta del módulo Go       |
| `version` | string | —                | Versión mínima de Go     |

### `python`

| Campo     | Tipo   | Predeterminada | Descripción              |
|-----------|--------|----------------|--------------------------|
| `version` | string | —              | Versión mínima de Python |
| `path`    | string | auto-detectada | Ruta al binario Python   |

### `server`

| Campo           | Tipo   | Predeterminado | Descripción              |
|-----------------|--------|----------------|--------------------------|
| `port`          | int    | `8080`         | Puerto del servidor HTTP |
| `host`          | string | `localhost`    | Dirección de enlace      |
| `read_timeout`  | string | `30s`          | Tiempo máximo de lectura |
| `write_timeout` | string | `30s`          | Tiempo máximo de escritura |
| `idle_timeout`  | string | `120s`         | Tiempo máximo inactivo   |

### `database`

| Campo              | Tipo   | Predeterminado       | Descripción                  |
|--------------------|--------|----------------------|------------------------------|
| `driver`           | string | `sqlite`             | Driver de base de datos (`sqlite`, `postgres`, `mysql`) |
| `dsn`              | string | `file:app.db`        | Nombre de fuente de datos    |
| `max_open_conns`   | int    | `25`                 | Máximo de conexiones abiertas |
| `max_idle_conns`   | int    | `25`                 | Máximo de conexiones inactivas |
| `conn_max_lifetime`| string | `1h`                 | Tiempo máximo de conexión    |

### `transpiler`

| Campo          | Tipo   | Predeterminada | Descripción                  |
|----------------|--------|----------------|------------------------------|
| `output_dir`   | string | `./gen`        | Directorio base de salida    |
| `py_output_dir`| string | `./pygo_py`    | Directorio de salida Python  |
| `go_output_dir`| string | `./pygo_go`    | Directorio de salida Go      |
| `verbose`      | bool   | `false`        | Logging detallado del transpiler |

### `logging`

| Campo    | Tipo   | Predeterminado | Descripción             |
|----------|--------|----------------|-------------------------|
| `level`  | string | `info`         | Nivel de log (`debug`, `info`, `warn`, `error`) |
| `format` | string | `json`         | Formato de log (`json`, `text`) |
| `output` | string | `stdout`       | Salida de log (`stdout`, `stderr`) |

## Variables de Entorno

Todos los valores de configuración pueden sobrescribirse usando variables de entorno con el prefijo `PYGO_`:

```bash
export PYGO_SERVER_PORT=9090
export PYGO_DATABASE_DRIVER=postgres
export PYGO_DATABASE_DSN="postgres://user:pass@localhost:5432/mydb"
```

## Ejemplo: PostgreSQL

```yaml
database:
  driver: "postgres"
  dsn: "postgres://user:pass@localhost:5432/myapp?sslmode=disable"
  max_open_conns: 100
  max_idle_conns: 50
```

## Ejemplo: MySQL

```yaml
database:
  driver: "mysql"
  dsn: "user:password@tcp(localhost:3306)/myapp?parseTime=true"
```
