---
title: Referencia CLI
description: Referencia completa de los comandos de la CLI de PyGo.
---

# Referencia CLI

La CLI de PyGo (`pygo`) proporciona comandos para gestión de proyectos, generación de código y ejecución del servidor.

## Comandos

### `pygo new`

Crear un nuevo proyecto de PyGo.

```bash
pygo new <nombre-proyecto>
```

Crea un nuevo proyecto con la estructura estándar de PyGo:

```
myapp/
├── app/
│   ├── web/        # Archivos DSL .pgo (modelos, handlers, rutas)
│   ├── templates/  # Plantillas HTML (HTMX)
│   ├── core/       # Módulos runtime Python
│   └── pygo.toml   # Configuración del proyecto
├── install.sh      # Instalador de dependencias Python
└── README.md
```

### `pygo dev`

Iniciar el servidor de desarrollo con recarga en caliente.

```bash
pygo dev
```

Transpila archivos `.pgo` e inicia el supervisor + servidor HTTP.

### `pygo gen`

Transpilar archivos `.pgo` en `gen_py.py` y `gen_go.go`.

```bash
pygo gen web/app.pgo
```

O transpilar todos los archivos `.pgo` del proyecto:

```bash
pygo gen
```

### `pygo build`

Construir el proyecto para producción.

```bash
pygo build --embed-python
```

**Banderas:**
- `--embed-python` — Empaquetar con PyOxidizer para despliegue binario único

### `pygo test`

Ejecutar tests.

```bash
pygo test -v
```

## Configuración

PyGo lee `pygo.toml` desde la raíz del proyecto:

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

## Repositorio

GitHub: https://github.com/Ander-Labs/pygo
