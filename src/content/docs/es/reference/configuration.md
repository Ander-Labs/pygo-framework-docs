---
title: Configuración
description: Referencia del archivo de configuración de PyGo (pygo.toml) para v2.2.4.
---

# Configuración

PyGo usa un archivo `pygo.toml` en la raíz del proyecto para la configuración. No hay
`dsl_version` ni ajustes de transpilador — el framework es Go + Python nativo.

## Ejemplo

```toml
[project]
name = "myapp"
version = "0.1.0"
description = "Mi aplicación PyGo"

[framework]
entrypoint_web = "app/modules/core/web/entry.go"
entrypoint_python = "app/modules/core/app/main.py"
python_path = "app"

[server]
host = "127.0.0.1"
port = 8080
socket = "storage/.pygo.sock"

[python]
interpreter = "python3"

[modules]
internal = ["core", "auth", "i18n", "admin", "notifications", "ui"]
installed = []

[database]
default = "sqlite"

[i18n]
locales_dir = "app/modules/core/app/locales"
fallback = "en"
```

## Secciones

### `[project]`

| Campo | Tipo | Descripción |
|-------|------|-------------|
| `name` | string | Nombre del proyecto |
| `version` | string | Versión del proyecto (semver) |
| `description` | string | Descripción corta |

### `[framework]`

| Campo | Tipo | Descripción |
|-------|------|-------------|
| `entrypoint_web` | string | Archivo Go que arranca la capa web |
| `entrypoint_python` | string | Archivo Python que arranca el runtime de dominio |
| `python_path` | string | Ruta del paquete raíz para el runtime de Python |

### `[server]`

| Campo | Tipo | Por defecto | Descripción |
|-------|------|---------|-------------|
| `host` | string | `127.0.0.1` | Dirección de enlace |
| `port` | int | `8080` | Puerto HTTP |
| `socket` | string | `storage/.pygo.sock` | Ruta UDS usada para llamadas Go↔Python |

### `[python]`

| Campo | Tipo | Por defecto | Descripción |
|-------|------|---------|-------------|
| `interpreter` | string | `python3` | Comando del intérprete Python |

### `[modules]`

| Campo | Tipo | Descripción |
|-------|------|-------------|
| `internal` | string[] | Módulos integrados disponibles para el proyecto |
| `installed` | string[] | Módulos instalados desde el registro |

### `[database]`

| Campo | Tipo | Por defecto | Descripción |
|-------|------|---------|-------------|
| `default` | string | `sqlite` | Backend de base de datos por defecto |

### `[i18n]`

| Campo | Tipo | Por defecto | Descripción |
|-------|------|---------|-------------|
| `locales_dir` | string | `app/modules/core/app/locales` | Directorio con archivos de locale |
| `fallback` | string | `en` | Locale de respaldo |

## Variables de entorno

La configuración puede ser sobrescrita con variables de entorno:

```bash
export PYGO_SERVER_PORT=9090
export PYGO_PYTHON_INTERPRETER=/usr/bin/python3.11
```

## Repositorio

GitHub: https://github.com/PyGo-Labs/pygo-framework
