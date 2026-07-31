---
title: Array[T]
description: Generic array types with full type safety in PyGo.
---

# Array[T]

PyGo provides first-class support for generic array types using the `Array[T]` syntax. Arrays are type-safe at compile time and mechanically transpiled to idiomatic Go slices and Python lists.

## Basic Usage

```python
from pygo import model, Array

@model
class Team:
    name: str
    members: Array[str]  # Array of strings
    scores: Array[int]   # Array of integers
```

## Nested Arrays

```python
@model
class Matrix:
    data: Array[Array[float]]  # 2D array of floats
```

## Arrays of Models

```python
@model
class User:
    name: str
    tags: Array[str]

@model
class Project:
    title: str
    users: Array[User]  # Array of model instances
```

## Type Safety

Arrays are validated at compile time:

```python
team = Team(name="Alpha", members=["Alice", "Bob"])

# This is valid
team.members.append("Charlie")

# Arrays preserve type safety — you cannot append an int to Array[str]
# The transpiler generates type-safe code in both Go and Python
```

## Generated Code

**Go:**
```go
type Team struct {
    Name   string   `json:"name"`
    Members []string `json:"members"`
    Scores []int    `json:"scores"`
}
```

**Python:**
```python
class Team(BaseModel):
    name: str
    members: list[str]
    scores: list[int]
```

## Database Representation

Arrays are stored in the database based on the backend:

- **PostgreSQL**: Native `ARRAY` type
- **SQLite**: JSON-encoded array

```sql
-- PostgreSQL
CREATE TABLE team (
    id INTEGER PRIMARY KEY,
    name TEXT NOT NULL,
    members TEXT[],
    scores INTEGER[]
);
```

## Array Operations

PyGo provides a set of operations that work on arrays in both Go and Python:

### Append

```python
team.members.append("David")
```

### Extend

```python
team.members.extend(["Eve", "Frank"])
```

### Filter

```python
active_users = team.users.filter(active=True)
```

### Map

```python
names = team.users.map(lambda u: u.name)
```

### Length

```python
count = len(team.members)
```

## Nullable Arrays

Use `Optional[Array[T]]` for nullable arrays:

```python
from pygo import model, Array, Optional

@model
class Team:
    name: str
    members: Optional[Array[str]] = None  # Can be NULL
```

## Best Practices

- Use `Array[str]` for homogeneous string collections
- Use `Array[Model]` for embedded model references
- Avoid arrays of arrays for better database compatibility
- Use `Array[str]` with PostgreSQL for native array operations
