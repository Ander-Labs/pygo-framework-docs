---
title: pygo-mcp — Servidor de Model Context Protocol
description: Servidor MCP que da a los asistentes de IA conocimiento de los módulos, tipos y estructura del proyecto PyGo.
---

# pygo-mcp — Servidor de Model Context Protocol

`pygo-mcp` es un servidor de [Model Context Protocol](https://modelcontextprotocol.io) para
el PyGo Framework. Ofrece a los asistentes de IA (Claude, Cursor, Windsurf y cualquier cliente MCP)
conocimiento preciso y actualizado de tu proyecto PyGo para que puedan ayudarte a escribir
código correcto en lugar de adivinar.

## Qué proporciona

- **Conocimiento del proyecto** — lee `pygo.toml`, los puntos de entrada y la estructura de módulos.
- **Catálogo de módulos** — lista los módulos internos e instalados y sus símbolos exportados.
- **Contexto de tipos** — expone los modelos de dominio y sus campos.
- **Ayuda de la CLI** — explica los comandos y flags de `pygo` desde la CLI real.
- **Ejemplos según el contexto** — genera fragmentos que coinciden con la estructura de tu proyecto.

## Instalar

```bash
pygo module install pygo-mcp
```

O ejecútalo directamente donde tu editor espera un servidor MCP.

## Configurar tu editor

Apunta el cliente MCP al binario `pygo-mcp` (o a `pygo mcp` si se expone como
subcomando en tu instalación). El servidor lee el proyecto en el directorio actual.

## Notas

- Repositorio fuente: https://github.com/PyGo-Labs/pygo-framework
- `pygo-mcp` habla con el mismo proyecto que gestiona la CLI; no transpila ni
  genera código por sí solo — observa tus fuentes Go + Python reales.
