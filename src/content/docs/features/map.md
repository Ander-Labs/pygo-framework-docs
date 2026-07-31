---
title: Map[K]V
description: Generic map types with key-value type constraints in PyGo.
---

# Map[K]V

PyGo provides first-class support for generic map types using the `Map[K, V]` syntax. Maps are type-safe at compile time and mechanically transpiled to idiomatic Go `map[K]V` and Python `dict[K, V]` types.

## Basic Usage

```python
from pygo import model, Map

@model
class Config:
    app_name: str
    settings: Map[str, str]      # Map of string keys to string values
    thresholds: Map[str, int]    # Map of string keys to int values
```

## Model Values

```python
@model
class User:
    name: str

@model
class Team:
    name: str
    members: Map[str, User]  # Map of user IDs to User objects
```

## Nested Maps

```python
@model
class MultiTenantConfig:
    data: Map[str, Map[str, str]]  # 2D map of strings
```

## Type Safety

Maps are validated at compile time:

```python
config = Config(
    app_name="MyApp",
    settings={"theme": "dark", "lang": "en"},
    thresholds={"max_retries": 3, "timeout": 30}
)

# Valid — accessing a known key type
theme = config.settings["theme"]

# Invalid — key type mismatch (the transpiler rejects this at compile time)
# config.settings[123]  # Error: 123 is not a str
```

## Generated Code

**Go:**
```go
type Config struct {
    AppName   string            `json:"app_name"`
    Settings  map[string]string `json:"settings"`
    Thresholds map[string]int    `json:"thresholds"`
}
```

**Python:**
```python
from typing import Dict

class Config(BaseModel):
    app_name: str
    settings: Dict[str, str]
    thresholds: Dict[str, int]
```

## Database Representation

Maps are stored in the database as follows:

- **PostgreSQL**: `JSONB` column type
- **SQLite**: `TEXT` (JSON-encoded)

```sql
CREATE TABLE config (
    id INTEGER PRIMARY KEY,
    app_name TEXT NOT NULL,
    settings JSONB,
    thresholds JSONB
);
```

## Map Operations

PyGo supports the following operations on maps:

### Insert/Update

```python
config.settings["theme"] = "light"
```

### Get with Default

```python
theme = config.settings.get("theme", "dark")
```

### Delete

```python
del config.settings["theme"]
```

### Contains Check

```python
if "theme" in config.settings:
    print(config.settings["theme"])
```

### Keys / Values / Items

```python
keys = config.settings.keys()      # ["app_name", "theme"]
values = config.settings.values()  # ["MyApp", "dark"]
items = config.settings.items()    # [("app_name", "MyApp"), ("theme", "dark")]
```

## Nullable Maps

Use `Optional[Map[K, V]]` for nullable maps:

```python
from pygo import model, Map, Optional

@model
class Config:
    app_name: str
    settings: Optional[Map[str, str]] = None  # Can be NULL
```

## Best Practices

- Use `Map[str, str]` for flexible key-value configuration
- Use `Map[str, Model]` for lookup tables and indexed collections
- Use `Map[str, Map[str, V]]` sparingly — consider flattening the structure
- Always provide default empty maps to avoid `nil`/`null` issues
