---
title: Conceptos centrales
description: Módulos, pygo.toml, puntos de entrada y cómo Go llama a Python sobre el UDS en PyGo.
---

# Conceptos centrales

Esta guía cubre los conceptos fundamentales de PyGo: módulos, la configuración `pygo.toml`, los dos puntos de entrada y la interoperabilidad Go↔Python.

## Módulos

Un proyecto PyGo es un conjunto de **módulos**. Cada módulo es un directorio con dos lados:

- Un **lado Go** bajo `app/modules/<name>/` que maneja HTTP, enrutado y middleware.
- Un **lado Python** bajo `app/modules/<name>/app/` que implementa la lógica de dominio y negocio.

El framework distribuye módulos internos: `core`, `auth`, `i18n`, `admin`, `notifications`, `ui`. Estos se listan en `pygo.toml` bajo `modules.internal`. Los módulos extra que añades van bajo `modules.installed` e se instalan con `pygo module install`.

## El archivo `pygo.toml`

`pygo.toml` es el único archivo de configuración del proyecto. Un ejemplo real:

```toml
[project]
name = "pygo-framework"
version = "2.2.4"
description = "PyGo Framework — dual-language web framework"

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
internal = ["core","auth","i18n","admin","notifications","ui"]
installed = []

[database]
default = "sqlite"

[i18n]
locales_dir = "app/modules/core/app/locales"
fallback = "en"
```

Los dos puntos de entrada le dicen al supervisor dónde empezar:

- `framework.entrypoint_web` — el archivo Go que sirve HTTP.
- `framework.entrypoint_python` — el archivo Python que arranca la capa de dominio.
- `python_path` — la raíz Python importable (`app`).

## El socket UDS

`server.socket` es la ruta del Unix Domain Socket usado para la interop (por defecto `storage/.pygo.sock`). Go y Python se comunican solo a través de este socket — no hay puerto de red para el canal de interop.

## Cómo Go llama a Python

Cuando la capa web Go necesita lógica de dominio, invoca una función Python a través de la capa de interop. Conceptualmente:

```go
// Capa web Go
result, err := pygo.Call("module.handler", map[string]any{ /* args */ })
```

Esa llamada se codifica como MessagePack, se escribe en el UDS, se decodifica en Python, la ejecuta la capa de dominio y el resultado se devuelve por el mismo medio. Desde el lado Python solo escribes funciones Python ordinarias de la biblioteca estándar; el supervisor las expone a Go.

```python
# Capa de dominio Python (app/modules/<name>/app/...)
def handler(args):
    # lógica de negocio con la stdlib de Python
    return {"ok": True}
```

Esto mantiene un límite limpio:

- **Go** = transporte web, enrutado, construcción de respuesta.
- **Python** = reglas de dominio, modelos, lógica de integración.

## Base de datos e i18n

- `database.default` selecciona la base de datos por defecto (p. ej. `sqlite`). PyGo usa `database/sql` en el lado Go y acceso a BD por stdlib de Python en el lado Python.
- `i18n.locales_dir` apunta a los archivos de traducción; `i18n.fallback` es el idioma de respaldo (p. ej. `en`).

## Siguientes pasos

- **[Arquitectura](/guides/architecture/)**
- **[Configuración](/reference/configuration/)**
- **[Referencia de la CLI](/reference/cli/)**
