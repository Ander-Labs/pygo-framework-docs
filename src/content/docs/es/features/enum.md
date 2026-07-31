---
title: Tipos Enum
description: Soporte native de enums con validación en tiempo de compilación en PyGo.
---

# Tipos Enum

PyGo proporciona soporte nativo para tipos enumerados (`Enum`) con validación en tiempo de compilación. Los enums se definen como clases `Enum` de Python en el DSL `.pgo` y se transpilan mecánicamente a constantes eficientes en Go.

## Definir un Enum

```python
from enum import Enum

class Status(str, Enum):
    ACTIVE = "active"
    INACTIVE = "inactive"
    ARCHIVED = "archived"
```

### Reglas de Enum

1. Los enums deben heredar de `str` (para valores de cadena) o `int` (para valores enteros)
2. Todos los miembros deben ser constantes en mayúsculas con snake_case
3. Los enums se validan en tiempo de compilación — solo se aceptan valores definidos
4. El transpiler genera código Go idiomático:

```go
type Status int

const (
    StatusActive    Status = 0
    StatusInactive  Status = 1
    StatusArchived  Status = 2
)
```

## Usar Enums en Modelos

```python
from pygo import model
from enum import Enum

class TaskPriority(str, Enum):
    LOW = "low"
    MEDIUM = "medium"
    HIGH = "high"
    CRITICAL = "critical"

@model
class Task:
    title: str
    priority: TaskPriority
    completed: bool = False
```

## Validación de Enums

Los enums se validan en **tiempo de compilación** por:

1. El visitor AST de Python (`gen_py`) — genera código Python validado
2. El transpiler de Go (`gen_go`) — genera constantes fuertemente tipadas en Go

```python
# Esto compila
task = Task(title="Bug fix", priority=TaskPriority.HIGH)

# Esto falla en tiempo de compilación
task = Task(title="Bug fix", priority="high")  # Error: "high" no es un TaskPriority
```

## Representación en Base de Datos

Por defecto, PyGo almacena los enums como su **valor de cadena** en la base de datos:

```sql
CREATE TABLE task (
    id INTEGER PRIMARY KEY,
    title TEXT NOT NULL,
    priority TEXT NOT NULL,  -- almacena "low", "medium", "high", "critical"
    completed BOOLEAN DEFAULT FALSE
);
```

Para almacenar como entero en su lugar, usa `EnumInt`:

```python
from pygo import EnumInt

class TaskPriority(EnumInt):
    LOW = 1
    MEDIUM = 2
    HIGH = 3
    CRITICAL = 4
```

## Mejores Prácticas

- Usa enums respaldados por cadena para valores legibles por humanos
- Usa `EnumInt` para eficiencia de almacenamiento cuando los valores no necesiten ser legibles
- Nunca conviertas cadenas directamente a enums — usa siempre la clase enum
