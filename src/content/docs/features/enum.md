---
title: Enum Types
description: Type-safe enum support in PyGo with compile-time validation.
---

# Enum Types

PyGo provides native support for enumerated types (`Enum`) with compile-time validation. Enums are defined as Python `Enum` classes in the `.pgo` DSL and are mechanically transpiled to efficient Go `int`-based constants.

## Defining an Enum

```python
from enum import Enum

class Status(str, Enum):
    ACTIVE = "active"
    INACTIVE = "inactive"
    ARCHIVED = "archived"
```

### Enum Rules

1. Enums must inherit from `str` (for string-backed) or `int` (for integer-backed)
2. All enum members must be uppercase snake_case constants
3. Enums are validated at compile time — only defined values are accepted
4. The transpiler generates idiomatic Go:

```go
type Status int

const (
    StatusActive    Status = 0
    StatusInactive  Status = 1
    StatusArchived  Status = 2
)
```

## Using Enums in Models

```python
from pygo import model
from enum import Enum

class TaskPriority(str, Enum):
    LOW = "low"
    MEDIUM = "medium"
    HIGH = "high"
    CRITICAL = "critical"

@model
class Task:
    title: str
    priority: TaskPriority
    completed: bool = False
```

## Enum Validation

Enums are validated at **compile time** by:

1. The Python AST visitor (`gen_py`) — generates validated Python code
2. The Go transpiler (`gen_go`) — generates strongly-typed Go constants

```python
# This compiles
task = Task(title="Bug fix", priority=TaskPriority.HIGH)

# This fails at compile time
task = Task(title="Bug fix", priority="high")  # Error: "high" is not a TaskPriority
```

## Database Representation

By default, PyGo stores enums as their **string value** in the database:

```sql
CREATE TABLE task (
    id INTEGER PRIMARY KEY,
    title TEXT NOT NULL,
    priority TEXT NOT NULL,  -- stores "low", "medium", "high", "critical"
    completed BOOLEAN DEFAULT FALSE
);
```

To store as an integer instead, use `EnumInt`:

```python
from pygo import EnumInt

class TaskPriority(EnumInt):
    LOW = 1
    MEDIUM = 2
    HIGH = 3
    CRITICAL = 4
```

## Best Practices

- Use string-backed enums for human-readable values
- Use `EnumInt` for storage efficiency when values don't need to be human-readable
- Never cast raw strings to enums — always use the enum class directly
