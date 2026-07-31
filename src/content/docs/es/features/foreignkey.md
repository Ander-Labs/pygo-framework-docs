---
title: ForeignKey & JOINs
description: Generación automática de JOINs y manejo de relaciones con ForeignKey en PyGo.
---

# ForeignKey & JOINs

PyGo proporciona manejo automático de relaciones de clave foránea con generación de JOINs en tiempo de compilación. Las claves foráneas se definen en el DSL `.pgo` usando la anotación de tipo `ForeignKey`, y el transpiler genera código Python y Go idiomático con soporte SQL JOIN apropiado.

## Definir Relaciones

### Uno-a-Muchos (OneToMany)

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
    author: ForeignKey[Author]  # Crea columna author_id
```

Esto genera:

**Struct de Go:**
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

## Consultas con JOINs

PyGo genera automáticamente consultas JOIN cuando accedes a modelos relacionados:

```python
# Obtener todos los posts con sus autores (hace JOIN automáticamente)
posts = Post.all(select_related=['author'])

for post in posts:
    print(f"{post.title} por {post.author.name}")
```

El transpiler genera el SQL apropiado:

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

## Filtrar por Relaciones

```python
# Encontrar todos los posts de un autor específico
author = Author.get(name="Jane Doe")
posts = Post.filter(author=author)

# Encontrar todos los autores que tienen posts no publicados
authors = Author.filter(posts__published=False)
```

## Opciones de Foreign Key

### Eliminación en Cadena (CASCADE)

```python
@model
class Post:
    title: str
    author: ForeignKey[Author, on_delete='cascade']
```

### Establecer Nulo (SET NULL)

```python
@model
class Post:
    title: str
    author: ForeignKey[Author, on_delete='set_null']
```

### Proteger (PROTECT)

```python
@model
class Post:
    title: str
    author: ForeignKey[Author, on_delete='protect']  # Por defecto
```

## Muchos-a-Muchos (ManyToMany)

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

PyGo crea automáticamente la tabla intermedia:

```sql
CREATE TABLE article_tags (
    article_id INTEGER NOT NULL,
    tag_id INTEGER NOT NULL,
    PRIMARY KEY (article_id, tag_id),
    FOREIGN KEY (article_id) REFERENCES article(id) ON DELETE CASCADE,
    FOREIGN KEY (tag_id) REFERENCES tag(id) ON DELETE CASCADE
);
```

## Relaciones Inversas

Accede a relaciones inversas automáticamente:

```python
author = Author.get(id=1)

# Todos los posts de este autor
author.posts.all()
```

## Consideraciones de Rendimiento

- Usa siempre `select_related()` cuando necesites datos relacionados para evitar consultas N+1
- Usa `prefetch_related()` para relaciones many-to-many y claves foráneas inversas
- PyGo genera consultas JOIN optimizadas — no se necesita SQL manual para patrones comunes
