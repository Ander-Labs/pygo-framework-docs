---
title: Configuración
description: Referencia del archivo de configuración de PyGo (pygo.toml).
---

# Configuración

PyGo usa un archivo `pygo.toml` en la raíz del proyecto para la configuración.

## Configuración Completa

```toml
# pygo.toml
dsl_version = "0.0.1"
name = "myapp"

[server]
host = "127.0.0.1"
port = 8080

[python]
interpreter = "python3"
module = "app.py"
```

## Secciones

### `server`

| Campo | Tipo   | Valor por defecto | Descripción             |
|-------|--------|-------------------|-------------------------|
| `host`| string | `"127.0.0.1"`     | Dirección de enlace     |
| `port`| int    | `8080`            | Puerto del servidor     |

### `python`

| Campo        | Tipo   | Valor por defecto | Descripción                  |
|--------------|--------|-------------------|------------------------------|
| `interpreter`| string | `"python3"`     | Path al intérprete Python    |
| `module`     | string | `"app.py"`      | Módulo Python a ejecutar     |

## Variables de Entorno

Los valores de configuración pueden sobrescribirse usando variables de entorno:

```bash
export PYGO_SERVER_PORT=9090
export PYGO_PYTHON_INTERPRETER=/usr/bin/python3.11
```

## Repositorio

GitHub: https://github.com/Ander-Labs/pygo
