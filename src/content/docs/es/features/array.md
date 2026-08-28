---
title: Tipos Array
description: Colecciones de valores en los modelos de dominio de PyGo.
---

# Tipos Array

PyGo representa las colecciones en la **capa de dominio Python** usando contenedores Python
estándar (`list`, `set`). No hay un tipo DSL especial — tus modelos usan colecciones
tipadas ordinarias.

## Listas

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

## Conjuntos

```python
from typing import Set

permissions: Set[str] = {"read", "write"}
```

## Colecciones anidadas

```python
from typing import List, Dict

matrix: List[List[int]] = [[1, 2], [3, 4]]
```

## Persistencia

Las colecciones son serializadas por la capa de datos (p. ej. JSON para backends relacionales,
o arrays nativos para almacenes de documentos) y se reconstruyen en contenedores Python al leerse.

## Buenas prácticas

- Tipa tus colecciones con `typing` para claridad y soporte de herramientas.
- Inicializa las colecciones mutables a `None` o a una fábrica (`field(default_factory=list)`)
  para evitar errores de estado compartido.
