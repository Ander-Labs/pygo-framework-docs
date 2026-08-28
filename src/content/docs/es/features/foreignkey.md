---
title: Claves foráneas y relaciones
description: Modelar relaciones entre modelos de dominio en PyGo.
---

# Claves foráneas y relaciones

PyGo modela las relaciones en la **capa de dominio Python**. No hay una declaración DSL
`ForeignKey`; expresas las relaciones con referencias tipadas y dejas que la
capa de datos las persista como claves foráneas.

## Uno a muchos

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

## Muchos a muchos

Usa una tabla de asociación o un modelo de unión:

```python
@dataclass
class PostTag:
    post_id: str
    tag_id: str
```

## Cargar relaciones

La capa de datos puede cargar la fila relacionada de forma eager o lazy:

```python
author = repo.get(Author, post.author_id)
```

## JOINs

Para vistas con muchas lecturas, consulta con un join explícito en lugar de búsquedas N+1:

```python
rows = repo.query("""
    SELECT p.*, a.name AS author_name
    FROM post p JOIN author a ON p.author_id = a.id
    WHERE p.author_id = ?
""", post.author_id)
```

## Buenas prácticas

- Almacena la clave foránea (`author_id`), no el objeto completo, en la fila hija.
- Mantén el recorrido de relaciones explícito en la capa de dominio para evitar consultas ocultas.
- Indexa las columnas FK en la definición de la base de datos.
