---
title: ForeignKey & JOINs
description: Automatic JOIN generation and relationship handling with ForeignKey in PyGo.
---

# ForeignKey & JOINs

PyGo provides automatic foreign key relationship handling with compile-time JOIN generation. Foreign keys are defined in the `.pgo` DSL using the `ForeignKey` type annotation, and the transpiler generates idiomatic Go and Python code with proper SQL JOIN support.

## Defining Relationships

### One-to-Many (OneToMany)

```python
from pygo import model, ForeignKey

@model
class Author:
    name: str
    email: str

@model
class Post:
    title: str
    content: str
    author: ForeignKey[Author]  # Creates author_id column
```

This generates:

**Go struct:**
```go
type Post struct {
    Title   string
    Content string
    Author  Author `db:"author_id"`
}
```

**Python:**
```python
class Post(BaseModel):
    title: str
    content: str
    author: Author = ForeignKey(Author)
```

## Querying with JOINs

PyGo automatically generates JOIN queries when you access related models:

```python
# Get all posts with their authors (automatically JOINs)
posts = Post.all(select_related=['author'])

for post in posts:
    print(f"{post.title} by {post.author.name}")
```

The transpiler generates the appropriate SQL:

```sql
SELECT
    post.id,
    post.title,
    post.content,
    author.id AS author__id,
    author.name AS author__name,
    author.email AS author__email
FROM post
INNER JOIN author ON post.author_id = author.id
```

## Filtering by Relationships

```python
# Find all posts by a specific author
author = Author.get(name="Jane Doe")
posts = Post.filter(author=author)

# Find all authors who have unpublished posts
authors = Author.filter(posts__published=False)
```

## Foreign Key Options

### CASCADE Delete

```python
@model
class Post:
    title: str
    author: ForeignKey[Author, on_delete='cascade']
```

### SET NULL

```python
@model
class Post:
    title: str
    author: ForeignKey[Author, on_delete='set_null']
```

### PROTECT

```python
@model
class Post:
    title: str
    author: ForeignKey[Author, on_delete='protect']  # Default
```

## Many-to-Many (ManyToMany)

```python
@model
class Tag:
    name: str

@model
class Article:
    title: str
    content: str
    tags: ManyToMany[Tag]
```

PyGo automatically creates the join table:

```sql
CREATE TABLE article_tags (
    article_id INTEGER NOT NULL,
    tag_id INTEGER NOT NULL,
    PRIMARY KEY (article_id, tag_id),
    FOREIGN KEY (article_id) REFERENCES article(id) ON DELETE CASCADE,
    FOREIGN KEY (tag_id) REFERENCES tag(id) ON DELETE CASCADE
);
```

## Reverse Relations

Access reverse relationships automatically:

```python
author = Author.get(id=1)

# All posts by this author
author.posts.all()
```

## Performance Considerations

- Always use `select_related()` when you need related data to avoid N+1 queries
- Use `prefetch_related()` for many-to-many and reverse foreign key relationships
- PyGo generates optimized JOIN queries — no manual SQL required for common patterns
