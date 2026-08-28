---
title: Optional Fields
description: Nullable and optional values in PyGo domain models.
---

# Optional Fields

Optional (nullable) values are expressed with Python's `typing.Optional[...]`
(or `| None` on Python 3.10+). PyGo does not use a DSL `?` modifier.

## Defining an optional field

```python
from dataclasses import dataclass
from typing import Optional

@dataclass
class User:
    id: str
    name: str
    phone: Optional[str] = None     # may be absent
    bio: Optional[str] = None
```

## Behavior

- `None` means "no value". The data layer stores `NULL` (or omits the key).
- On read, a missing column maps back to `None`.

## Validation

Optional fields that are present should still satisfy their type:

```python
user.phone = "555-0100"   # str, OK
# user.phone = 12345      # type error if validated
```

## Best practices

- Use `Optional[T]` rather than allowing untyped `None` everywhere.
- Provide explicit defaults (`= None`) in dataclasses to keep construction simple.
