---
title: Tipos Map
description: Mapas clave/valor en los modelos de dominio de PyGo.
---

# Tipos Map

Los mapas clave/valor viven en la **capa de dominio Python** como objetos `dict` estándar.
PyGo no tiene un tipo map DSL — usa diccionarios tipados.

## Definir un mapa

```python
from dataclasses import dataclass
from typing import Dict, str as Str  # pseudo; véase abajo

@dataclass
class Config:
    settings: Dict[str, str] = None   # {"theme": "dark", "lang": "en"}
```

## Mapas tipados

Usa `typing.Dict[K, V]` (o `dict[K, V]` en Python 3.9+):

```python
from typing import Dict

counters: Dict[str, int] = {"views": 0, "likes": 0}
```

## Mapas anidados

```python
from typing import Dict, List

catalog: Dict[str, List[str]] = {
    "featured": ["a", "b"],
    "archived": ["c"],
}
```

## Persistencia

Los mapas se serializan a JSON (o columnas JSONB/JSON nativas) y se deserializan de vuelta a
`dict` Python al leerse.

## Buenas prácticas

- Prefiere el tipado `Dict[K, V]` para legibilidad.
- Valida claves/valores en el límite (parsing de la petición) en lugar de en lo profundo del modelo.
