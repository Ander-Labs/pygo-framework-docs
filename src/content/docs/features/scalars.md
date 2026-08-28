---
title: UUID, Email & DateTime
description: Validated scalar types in PyGo's domain layer (UUID, Email, DateTime, URL, Phone, Decimal).
---

# UUID, Email, DateTime & Other Scalars

PyGo models common scalar types in the **Python domain layer**. There is no DSL
that "generates" these — you use Python's standard types and validate at the
boundary (request parsing, model construction).

## UUID

```python
import uuid
from dataclasses import dataclass

@dataclass
class User:
    id: uuid.UUID
    name: str

user = User(id=uuid.uuid4(), name="Ada")
```

Persisted as `UUID` (Postgres) or `TEXT` (SQLite) with a v4 value.

## Email

Validate with a small helper or a validation library at the boundary:

```python
import re

EMAIL_RE = re.compile(r"^[^@\s]+@[^@\s]+\.[^@\s]+$")

def valid_email(value: str) -> bool:
    return bool(EMAIL_RE.match(value))
```

## DateTime

Use timezone-aware `datetime` and store in UTC:

```python
from datetime import datetime, timezone

now = datetime.now(timezone.utc)
```

## URL / Phone

Plain `str` validated by regex or a validation helper, same pattern as email.

## Decimal

Use `decimal.Decimal` for money — never `float`:

```python
from decimal import Decimal

price = Decimal("19.99")
```

## Type summary

| Concept | Python type | Notes |
|---------|-------------|-------|
| `UUID` | `uuid.UUID` | v4 primary keys |
| `Email` | `str` (validated) | validate at boundary |
| `DateTime` | `datetime` (tz-aware) | store UTC |
| `URL` | `str` | validate scheme+host |
| `Phone` | `str` | E.164 recommended |
| `Decimal` | `Decimal` | money/precision |

## Best practices

- Use `UUID` primary keys instead of auto-increment integers.
- Validate emails/scalars at the model boundary, not deep in controllers.
- Store all datetimes in UTC; convert to local only for display.
- Use `Decimal` for monetary values.
