---
title: Map Types
description: Key/value maps in PyGo domain models.
---

# Map Types

Key/value maps live in the **Python domain layer** as standard `dict` objects.
PyGo has no DSL map type — use typed dictionaries.

## Defining a map

```python
from dataclasses import dataclass
from typing import Dict, str as Str  # pseudo; see below

@dataclass
class Config:
    settings: Dict[str, str] = None   # {"theme": "dark", "lang": "en"}
```

## Typed maps

Use `typing.Dict[K, V]` (or `dict[K, V]` on Python 3.9+):

```python
from typing import Dict

counters: Dict[str, int] = {"views": 0, "likes": 0}
```

## Nested maps

```python
from typing import Dict, List

catalog: Dict[str, List[str]] = {
    "featured": ["a", "b"],
    "archived": ["c"],
}
```

## Persistence

Maps serialize to JSON (or native JSONB/JSON columns) and deserialize back into
Python `dict` on read.

## Best practices

- Prefer `Dict[K, V]` typing for readability.
- Validate keys/values at the boundary (request parsing) rather than deep in the model.
