---
title: Foreign Keys & Relations
description: Modeling relationships between domain models in PyGo.
---

# Foreign Keys & Relations

PyGo models relationships in the **Python domain layer**. There is no DSL
`ForeignKey` declaration; you express relations with typed references and let the
data layer persist them as foreign keys.

## One-to-many

```python
from dataclasses import dataclass, field
from typing import List, Optional

@dataclass
class Author:
    id: str
    name: str

@dataclass
class Post:
    id: str
    title: str
    author_id: str                 # FK -> Author.id
    tags: List[str] = field(default_factory=list)
```

## Many-to-many

Use an association table or a join model:

```python
@dataclass
class PostTag:
    post_id: str
    tag_id: str
```

## Loading relations

The data layer can eager- or lazy-load the related row:

```python
author = repo.get(Author, post.author_id)
```

## JOINs

For read-heavy views, query with an explicit join instead of N+1 lookups:

```python
rows = repo.query("""
    SELECT p.*, a.name AS author_name
    FROM post p JOIN author a ON p.author_id = a.id
    WHERE p.author_id = ?
""", post.author_id)
```

## Best practices

- Store the foreign key (`author_id`), not the full object, on the child row.
- Keep relation traversal explicit in the domain layer to avoid hidden queries.
- Index FK columns in the database definition.
