---
title: Introducción a PyGo
description: Instala PyGo y construye tu primera aplicación de doble lenguaje en menos de 5 minutos.
---

# Introducción

Esta guía te ayuda a instalar PyGo y crear tu primer proyecto.

## Requisitos previos

- **Go 1.26.6+** — para la capa HTTP/web nativa y la CLI.
- **Python 3.11+** — para la capa de dominio/lógica de negocio.
- Un shell tipo Unix (Linux, macOS) o Windows. La CLI incluye binarios precompilados para `linux`/`darwin` (amd64, arm64) y `windows` (amd64).

> PyGo no requiere Node.js, npm ni pnpm. Estos solo se usan para construir *este sitio de documentación*. El framework en sí es Go + Python.

## Instalar la CLI

La forma recomendada es el script universal de instalación, que descarga el binario crudo para tu plataforma, verifica su checksum SHA-256 contra `checksums.txt` e instala en `~/.local/bin`:

```bash
curl -sL https://raw.githubusercontent.com/PyGo-Labs/pygo-framework/main/install.sh | bash
export PATH="$HOME/.local/bin:$PATH"
```

Puedes fijar una versión o cambiar el directorio de instalación con variables de entorno:

```bash
PYGO_VERSION=2.2.4 PYGO_INSTALL_DIR="$HOME/.local/bin" \
  curl -sL https://raw.githubusercontent.com/PyGo-Labs/pygo-framework/main/install.sh | bash
```

Alternativamente, actualiza una CLI ya instalada con:

```bash
pygo upgrade
```

## Verificar la instalación

```bash
pygo version
```

Salida esperada:

```text
pygo version 2.2.4
```

## Crear tu primer proyecto

```bash
pygo new myapp
cd myapp
pygo dev
```

`pygo dev` inicia un supervisor de Go que arranca el runtime de Python sobre un Unix Domain Socket local y sirve tu app en http://127.0.0.1:8080.

## Estructura del proyecto

Un proyecto recién generado refleja las rutas reales de `pygo.toml`:

```text
myapp/
├── pygo.toml                     # Configuración del proyecto
├── app/
│   ├── modules/                  # Una carpeta por módulo
│   │   ├── core/                 # Módulo central integrado
│   │   │   ├── web/entry.go      # Punto de entrada HTTP de Go (framework.entrypoint_web)
│   │   │   └── app/main.py       # Punto de entrada de dominio Python (framework.entrypoint_python)
│   │   ├── auth/                 # Módulo interno (Go + Python)
│   │   ├── i18n/                 # Módulo interno (Go + Python)
│   │   ├── admin/                # Módulo interno (Go + Python)
│   │   ├── notifications/        # Módulo interno (Go + Python)
│   │   └── ui/                   # Módulo interno (Go + Python)
│   └── ...                       # python_path = "app"
├── storage/
│   └── .pygo.sock                # Socket UDS (server.socket)
└── tasks/                        # Tareas ejecutables (pygo run <task>)
```

Los dos puntos de entrada se declaran en `pygo.toml`:

- `framework.entrypoint_web` → `app/modules/core/web/entry.go` (la capa web de Go)
- `framework.entrypoint_python` → `app/modules/core/app/main.py` (la capa de dominio Python)
- `python_path` → `app` (raíz del paquete Python importable)

Los módulos internos (`core`, `auth`, `i18n`, `admin`, `notifications`, `ui`) se distribuyen con el framework; los módulos adicionales se añaden a `modules.installed` vía `pygo module install`.

## ¿Qué sigue?

- **[Arquitectura](/guides/architecture/)** — cómo se comunican Go y Python.
- **[Conceptos centrales](/guides/core-concepts/)** — módulos y el modelo de interoperabilidad.
- **[Configuración](/reference/configuration/)** — la referencia completa de `pygo.toml`.
