---
title: Campos opcionales
description: Valores nulables y opcionales en los modelos de dominio de PyGo.
---

# Campos opcionales

Los valores opcionales (nulables) se expresan con `typing.Optional[...]` de Python
(o `| None` en Python 3.10+). PyGo no usa un modificador `?` DSL.

## Definir un campo opcional

```python
from dataclasses import dataclass
from typing import Optional

@dataclass
class User:
    id: str
    name: str
    phone: Optional[str] = None     # puede estar ausente
    bio: Optional[str] = None
```

## Comportamiento

- `None` significa "sin valor". La capa de datos almacena `NULL` (u omite la clave).
- Al leer, una columna ausente se mapea de vuelta a `None`.

## Validación

Los campos opcionales que están presentes deben seguir satisfaciendo su tipo:

```python
user.phone = "555-0100"   # str, OK
# user.phone = 12345      # error de tipo si se valida
```

## Buenas prácticas

- Usa `Optional[T]` en lugar de permitir `None` sin tipar en todas partes.
- Proporciona valores por defecto explícitos (`= None`) en los dataclasses para mantener la construcción simple.
