---
title: Referencia CLI
description: Referencia completa de los comandos de la CLI de PyGo.
---

# Referencia CLI

La CLI de PyGo (`pygo`) proporciona comandos para gestión de proyectos, generación de código y ejecución del servidor.

## Comandos

### `pygo init`

Crear un nuevo proyecto de PyGo.

```bash
pygo init <nombre-proyecto>
```

**Banderas:**
- `--template <template>` — Plantilla a usar (predeterminada: `default`)
- `--go-module <path>` — Ruta del módulo Go (predeterminada: `github.com/user/nombre-proyecto`)

### `pygo dev`

Iniciar el servidor de desarrollo con recarga en caliente.

```bash
pygo dev [file.pgo] [opciones]
```

**Banderas:**
- `--port <numero>` — Puerto de escucha (predeterminado: `8080`)
- `--host <address>` — Dirección de enlace (predeterminada: `localhost`)
- `--watch` — Observar cambios de archivos y reconstruir (predeterminado: `true`)

### `pygo build`

Construir el proyecto para producción.

```bash
pygo build [file.pgo] [opciones]
```

**Banderas:**
- `--output <path>` — Directorio de salida (predeterminado: `./dist`)
- `--go-output <path>` — Ruta del binario Go (predeterminado: `./dist/server`)
- `--pyoxidizer` — Empaquetar con PyOxidizer para despliegue binario único

### `pygo serve`

Ejecutar el servidor de producción.

```bash
pygo serve [opciones]
```

**Banderas:**
- `--port <numero>` — Puerto de escucha (predeterminado: `8080`)
- `--host <address>` — Dirección de enlace (predeterminada: `0.0.0.0`)
- `--workers <numero>` — Número de workers de Go (predeterminado: `GOMAXPROCS`)

### `pygo gen-py`

Generar código Python desde archivos `.pgo`.

```bash
pygo gen-py <file.pgo> --output <dir>
```

### `pygo gen-go`

Generar código Go desde archivos `.pgo`.

```bash
pygo gen-go <file.pgo> --output <dir>
```

### `pygo transpile`

Ejecutar ambas generaciones de código.

```bash
pygo transpile <file.pgo> --py-output <dir> --go-output <dir>
```

### `pygo version`

Imprimir la versión actual de PyGo.

```bash
pygo version
```

**Salida:**
```
PyGo Framework v1.0.0
Go runtime: go1.22.x
Python runtime: 3.11.x
```

### `pygo help`

Mostrar ayuda para cualquier comando.

```bash
pygo help [comando]
```

## Banderas Globales

Estas banderas pueden pasarse a cualquier comando:

- `--verbose` / `-v` — Habilitar logging detallado
- `--quiet` / `-q` — Suprimir toda salida excepto errores
- `--config <path>` — Ruta al archivo `pygo.yaml` (predeterminada: `./pygo.yaml`)
- `--no-color` — Deshabilitar colores en la salida

## Archivo de Configuración

PyGo lee `pygo.yaml` desde la raíz del proyecto:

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

database:
  driver: "sqlite"
  dsn: "file:app.db?mode=rw&cache=shared"
```
