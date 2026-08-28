---
title: Tutorial 4 — Registro estructurado
description: Emite logs estructurados desde la capa web Go y la capa de dominio Python en PyGo.
---

# Tutorial 4 — Registro estructurado

PyGo emite logs estructurados desde ambas capas. Como Go y Python comparten un
proceso sobre UDS, los logs permanecen correlacionados.

## Registro de dominio en Python

```python
# app/modules/core/app/log.py
import json
import sys

def info(event: str, data: dict | None = None):
    rec = {"level": "info", "event": event}
    if data: rec["data"] = data
    print(json.dumps(rec), file=sys.stderr)
    sys.stderr.flush()
```

Llámalo desde tu código de dominio:

```python
from log import info
info("user.login", {"user_id": uid})
```

## Registro web en Go

```go
log.Printf("info event=user.login user_id=%s", uid)
```

## Niveles

| Nivel | Cuándo |
|-------|------|
| `debug` | Diagnósticos detallados |
| `info` | Eventos de negocio clave |
| `warn` | Problemas esperados (404, límite de tasa) |
| `error` | Errores inesperados |
| `fatal` | Crítico; detiene la app |

## Buenas prácticas

- Registra en `stderr` en ambas capas para que un gestor de procesos los recoja.
- Incluye un id de correlación (tenant, petición, usuario) en cada línea.
- Mantén `data` como un mapa plano de escalares — fácil de consultar después.
