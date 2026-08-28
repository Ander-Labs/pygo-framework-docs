---
title: Tipos Enum
description: Cómo se modelan los valores enumerados en la capa de dominio de PyGo.
---

# Tipos Enum

PyGo modela los valores enumerados en la **capa de dominio Python**, no en un DSL personalizado.
Los enums son clases Python `enum.Enum` ordinarias (o constantes de cadena) que tus modelos de
dominio usan para estado, rol y otros campos de valor fijo.

## Definir un enum

```python
# app/modules/core/app/enums.py
import enum

class Status(str, enum.Enum):
    ACTIVE = "active"
    INACTIVE = "inactive"
    PENDING = "pending"

class Role(int, enum.Enum):
    ADMIN = 1
    AUTHOR = 2
    READER = 3
```

Los enums respaldados por cadena almacenan valores legibles por humanos (`"active"`); los enums enteros almacenan
valores compactos (`1`, `2`, `3`).

## Usar enums en un modelo

```python
from dataclasses import dataclass
from .enums import Status, Role

@dataclass
class User:
    id: str
    name: str
    status: Status
    role: Role
```

## Validación

Como el campo se tipa como `Status`, asignar un valor inválido falla en tiempo de ejecución:

```python
user = User(id="1", name="Ada", status=Status.ACTIVE, role=Role.ADMIN)  # OK
# user.status = "active"  # error de tipo / error de validación
```

## Representación en base de datos

Los enums se persisten por su valor:

- enums de cadena → `TEXT` (`"active"`, `"inactive"`, `"pending"`)
- enums enteros → `INTEGER` (`1`, `2`, `3`)

## Buenas prácticas

- Prefiere enums respaldados por cadena para valores que leen humanos.
- Prefiere enums enteros cuando importa el tamaño de almacenamiento.
- Siempre referencia el miembro del enum, nunca un literal en crudo.
