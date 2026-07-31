---
title: Optional Types
description: Explicit nullability without None ambiguity in PyGo.
---

# Optional

PyGo provides explicit nullability handling through the `Optional[T]` type. Unlike Python's `None`, which can be ambiguous (is it a missing value or an intentionally unset value?), PyGo's `Optional[T]` makes nullability explicit, compile-time checked, and transpiled consistently to both Go and Python.

## Basic Usage

```python
from pygo import model, Optional

@model
class User:
    name: str
    nickname: Optional[str] = None  # Explicitly nullable, defaults to None
    age: Optional[int]              # Explicitly nullable, no default
```

## Optional vs Default

```python
@model
class User:
    # This field MUST be provided (not null allowed)
    name: str

    # This field can be null, defaults to None
    nickname: Optional[str] = None

    # This field can be null, must be explicitly provided
    age: Optional[int]

    # This field has a default value but is NOT nullable
    status: str = "active"
```

## Generated Code

**Go:**
```go
type User struct {
    Name     string  `json:"name"`
    Nickname *string `json:"nickname"`         // pointer for nullable
    Age      *int    `json:"age"`              // pointer for nullable
    Status   string  `json:"status"`           // not nullable
}
```

**Python:**
```python
from typing import Optional

class User(BaseModel):
    name: str
    nickname: Optional[str] = None
    age: Optional[int]
    status: str = "active"
```

## Null-Safe Access

PyGo provides null-safe access patterns:

```python
user = User(name="Alice")

# Safe — no error even if nickname is None
if user.nickname is not None:
    print(user.nickname.upper())

# Null-safe chaining (no runtime error)
length = user.nickname?.length  # Returns None if nickname is None
```

## Database Representation

```sql
CREATE TABLE user (
    id INTEGER PRIMARY KEY,
    name TEXT NOT NULL,
    nickname TEXT,           -- NULL allowed (Optional[str])
    age INTEGER,             -- NULL allowed (Optional[int])
    status TEXT NOT NULL     -- NULL not allowed (str, not Optional)
);
```

## Optional with Complex Types

```python
from pygo import model, Optional, Array

@model
class Profile:
    tags: Optional[Array[str]] = None  # Optional array
    metadata: Optional[dict] = None    # Optional map/dict
```

## Validation

Optional fields are validated at compile time:

```python
user = User(name="Alice", age=30)

# Valid — age is Optional[int], 30 is an int
user.age = 31

# Invalid — the transpiler rejects this (str is not int)
# user.age = "thirty"  # Compile-time error

# Setting to None is always valid for Optional[T]
user.age = None
```

## Best Practices

- Use `Optional[T]` explicitly when a field can be null
- Use `T` (without Optional) when a field must always have a value
- Always provide sensible defaults for optional fields where possible
- Use `Optional[str] = None` rather than `str = None` for clarity
- Prefer `Optional` over union types with `None` (e.g., `T | None`)

## Migration from Python

If you have existing Python code with `Union[T, None]` or `T | None`:

```python
# Old Python syntax (still works)
nickname: str | None = None
age: Union[int, None] = None

# PyGo preferred (explicit and clear)
nickname: Optional[str] = None
age: Optional[int] = None
```

The transpiler handles both, but `Optional[T]` is the recommended style for new PyGo projects.
