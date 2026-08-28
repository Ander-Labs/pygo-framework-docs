---
title: Guía de instalación
description: Guía completa de instalación del PyGo Framework en Linux, macOS y Windows.
---

# Instalación

Esta página cubre en profundidad la instalación de la CLI de PyGo: el script de instalación, variables de entorno, descarga manual desde los releases de GitHub, autoupdate, verificación de checksum y solución de problemas.

## Requisitos del sistema

| Componente | Versión mínima |
|-----------|-----------------|
| Go        | 1.26.6+         |
| Python    | 3.11+           |
| SO        | Linux, macOS, Windows |

> PyGo **no** requiere Node.js. Es un framework de Go + Python. (Node solo se necesita para construir este sitio de documentación).

## Opción 1 — Script universal de instalación (recomendado)

El script descarga el binario crudo `pygo-v{ver}-{os}-{arch}` para tu plataforma, verifica `checksums.txt` e instala en `~/.local/bin`:

```bash
curl -sL https://raw.githubusercontent.com/PyGo-Labs/pygo-framework/main/install.sh | bash
export PATH="$HOME/.local/bin:$PATH"
```

### Variables de entorno

| Variable            | Propósito                                                    | Por defecto            |
|---------------------|------------------------------------------------------------|--------------------|
| `PYGO_VERSION`      | Fija una versión concreta (p. ej. `2.2.4`).                     | última versión     |
| `PYGO_INSTALL_DIR`  | Dónde se instala el binario.                            | `~/.local/bin`     |

Ejemplo:

```bash
PYGO_VERSION=2.2.4 PYGO_INSTALL_DIR="$HOME/.bin" \
  curl -sL https://raw.githubusercontent.com/PyGo-Labs/pygo-framework/main/install.sh | bash
```

## Opción 2 — Descarga manual desde GitHub Releases

Descarga el binario para tu plataforma directamente desde la [página de releases](https://github.com/PyGo-Labs/pygo-framework/releases) y colócalo en tu `PATH`:

```bash
# Linux amd64
curl -L https://github.com/PyGo-Labs/pygo-framework/releases/latest/download/pygo-v2.2.4-linux-amd64 -o ~/.local/bin/pygo
chmod +x ~/.local/bin/pygo

# macOS arm64
curl -L https://github.com/PyGo-Labs/pygo-framework/releases/latest/download/pygo-v2.2.4-darwin-arm64 -o ~/.local/bin/pygo
chmod +x ~/.local/bin/pygo
```

Binarios disponibles por plataforma:

- `pygo-v{ver}-linux-amd64`
- `pygo-v{ver}-linux-arm64`
- `pygo-v{ver}-darwin-amd64`
- `pygo-v{ver}-darwin-arm64`
- `pygo-v{ver}-windows-amd64`

Cada release también publica `checksums.txt` (SHA-256) para verificación.

## Verificar el checksum

Tras descargar, verifica el binario contra los checksums publicados:

```bash
curl -L https://github.com/PyGo-Labs/pygo-framework/releases/latest/download/checksums.txt -o checksums.txt
sha256sum -c --ignore-missing checksums.txt
```

El script de instalación realiza esta verificación automáticamente.

## Opción 3 — Autoupdate con `pygo upgrade`

Si ya tienes la CLI, actualízala en su sitio:

```bash
pygo upgrade
```

`pygo upgrade` descarga el último binario crudo, verifica `checksums.txt` e instala sobre el actual.

## Crear un proyecto

```bash
pygo new myapp
cd myapp
pygo dev
```

## Solución de problemas

**`pygo: command not found`**
Tu directorio de instalación no está en el `PATH`. Ejecuta `export PATH="$HOME/.local/bin:$PATH"` (o tu `PYGO_INSTALL_DIR`), o añádelo a tu perfil de shell.

**La verificación del checksum falló**
La descarga se interrumpió o el release se repuntó. Vuelve a ejecutar el instalador, o verifica manualmente con `sha256sum -c` como se muestra arriba.

**`pygo dev` no puede iniciar Python**
Asegúrate de que `python3` esté en el `PATH` (coincide con `python.interpreter` en `pygo.toml`). Ejecuta `pygo doctor` para diagnosticar la salud del proyecto.

**Se instaló la versión incorrecta**
Fija una versión con `PYGO_VERSION=2.2.4` para el instalador, o ejecuta `pygo upgrade` tras configurar el release deseado.

## Siguientes pasos

- **[Introducción](/guides/getting-started/)**
- **[Arquitectura](/guides/architecture/)**
- **[Referencia de la CLI](/reference/cli/)**
