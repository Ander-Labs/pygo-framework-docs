---
title: Referencia de la CLI
description: Referencia de la interfaz de línea de comandos del PyGo Framework (v2.2.4).
---

# Referencia de la CLI de PyGo

La CLI `pygo` gestiona tu proyecto de principio a fin: scaffolding, servidor de desarrollo,
build, tests, migraciones, docs y autoupdate.

```bash
pygo [command] [arguments]
```

## Comportamiento global

- Ejecuta `pygo` sin argumentos para imprimir el banner y la lista de comandos.
- La CLI lee `pygo.toml` del directorio actual al ejecutar comandos de proyecto
  (`dev`, `build`, `test`, `migrate`, `seed`, `fmt`, `lint`, `docs`, `info`, `doctor`).

## Comandos

### `pygo new <project-name>`

Genera un nuevo proyecto PyGo (capa web Go + capa de dominio Python).

```bash
pygo new myapp
cd myapp
pygo dev
```

### `pygo dev`

Inicia el servidor de desarrollo con recarga en caliente. Un supervisor de Go arranca el
runtime de Python sobre un Unix Domain Socket (UDS) local y sirve HTTP.

```bash
pygo dev
```

| Flag | Descripción | Por defecto |
|------|-------------|---------|
| `--port` / `-p` | Puerto del servidor | `8080` |
| `--host` | Dirección de enlace | `127.0.0.1` |

### `pygo build`

Construye para producción.

```bash
# Binario único con el runtime de Python integrado
pygo build --embed-python

# Solo binario Go (Python corre junto vía UDS)
pygo build
```

| Flag | Descripción |
|------|-------------|
| `--embed-python` | Integra el intérprete/runtime de Python en un solo binario |
| `--output` / `-o` | Ruta de salida para el binario |

### `pygo test [module]`

Ejecuta tests para todo el proyecto o un módulo concreto.

```bash
pygo test
pygo test core
```

### `pygo run <task>`

Ejecuta una tarea del directorio `tasks/`.

```bash
pygo run seed_users
```

### `pygo migrate up | down | status`

Ejecuta las migraciones pendientes, revierte la última migración o muestra el estado de migración.

```bash
pygo migrate up
pygo migrate status
```

### `pygo seed`

Ejecuta los seeders de la base de datos.

### `pygo fmt`

Formatea el código Go y Python del proyecto.

### `pygo lint`

Valida la estructura y el código del proyecto (puntos de entrada, estructura de módulos, `pygo.toml`).

### `pygo docs`

Genera la documentación del proyecto.

### `pygo version`

Imprime la versión de la CLI (p. ej. `pygo v2.2.4-native`).

### `pygo upgrade`

Actualiza la CLI a la última versión de GitHub.

- Resuelve el último tag vía la API de GitHub.
- Descarga el binario crudo `pygo-v{version}-{os}-{arch}` (+ `.exe` en Windows).
- Lo verifica contra `checksums.txt` (SHA-256) cuando se publica.
- Lo instala en su sitio (sobrescribe el ejecutable actual).

```bash
pygo upgrade            # última
pygo upgrade v2.2.4     # versión concreta
```

:::tip
Si estás dentro de un checkout git del framework, `pygo upgrade` prefiere un
`git pull origin main` + reconstrucción local en lugar de la descarga del binario.
:::

### `pygo module install | list | search | remove | update`

Gestiona módulos desde el registro.

```bash
pygo module install pygo-i18n
pygo module list
pygo module search auth
pygo module update pygo-i18n
pygo module remove pygo-i18n
```

### `pygo info`

Muestra información del proyecto (nombre, versión, módulos, puntos de entrada).

### `pygo doctor`

Diagnostica la salud del proyecto (disponibilidad de Go/Python, socket, configuración, cableado de módulos).

## Instalación de la propia CLI

La CLI se distribuye como binario crudo por SO/arquitectura. La instalación más rápida:

```bash
curl -sL https://raw.githubusercontent.com/PyGo-Labs/pygo-framework/main/install.sh | bash
```

Variables de entorno:

| Variable | Descripción | Por defecto |
|----------|-------------|---------|
| `PYGO_VERSION` | Versión a instalar (p. ej. `v2.2.4`, `latest`) | `latest` |
| `PYGO_INSTALL_DIR` | Directorio de instalación | `~/.local/bin` |
