---
title: Enum Types
description: How enumerated values are modeled in PyGo's domain layer.
---

# Enum Types

PyGo models enumerated values in the **Python domain layer**, not in a custom DSL.
Enums are plain Python `enum.Enum` classes (or string constants) that your domain
models use for status, role, and other fixed-value fields.

## Defining an enum

```python
# app/modules/core/app/enums.py
import enum

class Status(str, enum.Enum):
    ACTIVE = "active"
    INACTIVE = "inactive"
    PENDING = "pending"

class Role(int, enum.Enum):
    ADMIN = 1
    AUTHOR = 2
    READER = 3
```

String-backed enums store human-readable values (`"active"`); integer enums store
compact values (`1`, `2`, `3`).

## Using enums in a model

```python
from dataclasses import dataclass
from .enums import Status, Role

@dataclass
class User:
    id: str
    name: str
    status: Status
    role: Role
```

## Validation

Because the field is typed as `Status`, assigning an invalid value fails at runtime:

```python
user = User(id="1", name="Ada", status=Status.ACTIVE, role=Role.ADMIN)  # OK
# user.status = "active"  # type error / validation error
```

## Database representation

Enums are persisted by their value:

- string enums → `TEXT` (`"active"`, `"inactive"`, `"pending"`)
- integer enums → `INTEGER` (`1`, `2`, `3`)

## Best practices

- Prefer string-backed enums for values that humans read.
- Prefer integer enums when storage size matters.
- Always reference the enum member, never a raw literal.
