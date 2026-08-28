---
title: Tutorial 4 — Structured Logging
description: Emit structured logs from both the Go web layer and the Python domain layer in PyGo.
---

# Tutorial 4 — Structured Logging

PyGo emits structured logs from both layers. Because Go and Python share one
process over UDS, logs stay correlated.

## Python domain logging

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

Call it from your domain code:

```python
from log import info
info("user.login", {"user_id": uid})
```

## Go web logging

```go
log.Printf("info event=user.login user_id=%s", uid)
```

## Levels

| Level | When |
|-------|------|
| `debug` | Detailed diagnostics |
| `info` | Key business events |
| `warn` | Expected problems (404, rate limit) |
| `error` | Unexpected errors |
| `fatal` | Critical; stops the app |

## Best practices

- Log to `stderr` in both layers so a process manager collects them.
- Include a correlation id (tenant, request, user) on every line.
- Keep `data` as a flat map of scalars — easy to query later.
