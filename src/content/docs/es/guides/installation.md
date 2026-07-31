---
title: Guía de Instalación
description: Guía completa de instalación para PyGo Framework en todas las plataformas.
---

# Instalación

## Requisitos del Sistema

| Componente | Versión Mínima |
|------------|----------------|
| Go         | 1.22+          |
| Python     | 3.10+          |
| OS         | Linux, macOS  |

> **Nota:** PyGo NO requiere pnpm, npm o Node.js. Usa Go y Python de forma nativa.

## Instalar Go

### Linux (Ubuntu/Debian)

```bash
sudo apt update
sudo apt install golang-go
```

### macOS

```bash
brew install go
```

## Instalar Python

### Linux (Ubuntu/Debian)

```bash
sudo apt install python3 python3-venv python3-pip
```

### macOS

```bash
brew install python@3.11
```

## Instalar PyGo

### Opción 1: Instalador Universal (Recomendado)

```bash
curl -fsSL https://pygo.dev/install.sh | bash
export PATH="$HOME/.local/bin:$PATH"
```

Esto instala desde GitHub releases: `Ander-Labs/pygo`.

### Opción 2: Desde el código fuente

```bash
git clone https://github.com/Ander-Labs/pygo.git
cd pygo
go build -o pygo ./cmd/pygo
sudo mv pygo /usr/local/bin/
```

### Opción 3: Desde GitHub Releases (cuando esté disponible)

```bash
# Descargar el último release (Linux)
curl -L https://github.com/Ander-Labs/pygo/releases/latest/download/pygo-linux-amd64 -o /usr/local/bin/pygo
chmod +x /usr/local/bin/pygo
```

> **Nota:** El paquete PyPI (`pip install pygo-framework`) aún no está disponible. Usa la instalación desde el código fuente por ahora.

## Configuración del Proyecto

Después de instalar PyGo globalmente, crea un nuevo proyecto:

```bash
pygo new myapp
cd myapp
./install.sh  # Instala dependencias Python en venv
```

## Verificar Instalación

```bash
pygo version
```

Salida esperada:

```
PyGo Framework v1.0.0
Go runtime: go1.22+
Python runtime: 3.10+
```

## Próximos Pasos

- [Guía de Comenzando](/es/guides/getting-started)
- [Guía de Arquitectura](/es/guides/architecture)
