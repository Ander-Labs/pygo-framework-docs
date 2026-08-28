---
title: pygo-mcp — Model Context Protocol Server
description: MCP server that gives AI assistants awareness of PyGo modules, types, and project structure.
---

# pygo-mcp — Model Context Protocol Server

`pygo-mcp` is a [Model Context Protocol](https://modelcontextprotocol.io) server for
PyGo Framework. It gives AI assistants (Claude, Cursor, Windsurf, and any MCP client)
accurate, up-to-date awareness of your PyGo project so they can help you write
correct code instead of guessing.

## What it provides

- **Project awareness** — reads `pygo.toml`, entrypoints, and the module layout.
- **Module catalog** — lists internal and installed modules and their exported symbols.
- **Type context** — surfaces domain models and their fields.
- **CLI help** — explains `pygo` commands and flags from the real CLI.
- **Context-aware examples** — generates snippets that match your project's structure.

## Install

```bash
pygo module install pygo-mcp
```

Or run it directly where your editor expects an MCP server.

## Configure your editor

Point the MCP client at the `pygo-mcp` binary (or `pygo mcp` if exposed as a
subcommand in your install). The server reads the project in the current directory.

## Notes

- Source repository: https://github.com/PyGo-Labs/pygo-framework
- `pygo-mcp` talks to the same project the CLI manages; it does not transpile or
  generate code on its own — it observes your real Go + Python sources.
