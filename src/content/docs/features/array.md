---
title: Array Types
description: Collections of values in PyGo domain models.
---

# Array Types

PyGo represents collections in the **Python domain layer** using standard Python
containers (`list`, `set`). There is no special DSL type — your models use plain
typed collections.

## Lists

```python
from dataclasses import dataclass
from typing import List

@dataclass
class User:
    id: str
    name: str
    tags: List[str] = None          # ["admin", "beta"]
    roles: List[str] = None
```

## Sets

```python
from typing import Set

permissions: Set[str] = {"read", "write"}
```

## Nested collections

```python
from typing import List, Dict

matrix: List[List[int]] = [[1, 2], [3, 4]]
```

## Persistence

Collections are serialized by the data layer (e.g. JSON for relational backends,
or native arrays for document stores) and reconstructed into Python containers on read.

## Best practices

- Type your collections with `typing` for clarity and tooling support.
- Default mutable collections to `None` or a factory (`field(default_factory=list)`)
  to avoid shared-state bugs.
