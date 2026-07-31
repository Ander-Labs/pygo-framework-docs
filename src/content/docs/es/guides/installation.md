---
title: Guía de Instalación
description: Guía completa de instalación para PyGo Framework en todas las plataformas.
---

# Instalación

## Requisitos del Sistema

| Componente | Versión Mínima |
|------------|----------------|
| Go         | 1.22+          |
| Python     | 3.11+          |
| pnpm       | 9+             |
| OS         | Linux, macOS, Windows |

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

### Windows

Descarga desde [go.dev/dl](https://go.dev/dl/).

## Instalar Python

### Linux (Ubuntu/Debian)

```bash
sudo apt install python3 python3-pip
```

### macOS

```bash
brew install python@3.11
```

### Windows

Descarga desde [python.org](https://www.python.org/downloads/).

## Instalar pnpm

```bash
# Usando npm (si está instalado)
npm install -g pnpm

# Usando corepack (recomendado)
corepack enable
corepack prepare pnpm@latest --activate
```

## Instalar PyGo

### Desde PyPI

```bash
pip install pygo-framework
```

### Desde el código fuente

```bash
git clone https://github.com/Ander-Labs/pygo-framework.git
cd pygo-framework
go install ./cmd/pygo@latest
```

## Verificar Instalación

```bash
pygo version
```

Salida esperada:

```
PyGo Framework v1.0.0
Go runtime: go1.22.x
Python runtime: 3.11.x
```

## Próximos Pasos

- [Guía de Comenzando](/es/guides/getting-started)
- [Guía de Arquitectura](/es/guides/architecture)
