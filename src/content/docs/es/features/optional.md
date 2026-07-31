---
title: Optional
description: Nulidad explícita sin ambigüedad de None en PyGo.
---

# Optional

PyGo proporciona manejo explícito de nulidad a través del tipo `Optional[T]`. A diferencia de `None` en Python, que puede ser ambiguo (¿es un valor faltante o un valor intencionalmente sin establecer?), `Optional[T]` de PyGo hace la nulidad explícita, verificada en tiempo de compilación, y transpilada consistentemente tanto a Go como a Python.

## Uso Básico

```python
from pygo import model, Optional

@model
class User:
    name: str
    nickname: Optional[str] = None  # Nulable de forma explícita, por defecto None
    age: Optional[int]              # Nulable de forma explícita, sin valor por defecto
```

## Optional vs Default

```python
@model
class User:
    # Este campo DEBE proporcionarse (no se permite nulo)
    name: str

    # Este campo puede ser nulo, por defecto None
    nickname: Optional[str] = None

    # Este campo puede ser nulo, debe proporcionarse explícitamente
    age: Optional[int]

    # Este campo tiene un valor por defecto pero NO es nulable
    status: str = "active"
```

## Código Generado

**Go:**
```go
type User struct {
    Name     string  `json:"name"`
    Nickname *string `json:"nickname"`         // puntero para nulable
    Age      *int    `json:"age"`              // puntero para nulable
    Status   string  `json:"status"`           // no nulable
}
```

**Python:**
```python
from typing import Optional

class User(BaseModel):
    name: str
    nickname: Optional[str] = None
    age: Optional[int]
    status: str = "active"
```

## Acceso Seguro de Nulos

PyGo proporciona patrones de acceso seguro para nulos:

```python
user = User(name="Alice")

# Seguro — no hay error incluso si nickname es None
if user.nickname is not None:
    print(user.nickname.upper())

# Encadenamiento seguro (sin error en tiempo de ejecución)
length = user.nickname?.length  # Devuelve None si nickname es None
```

## Representación en Base de Datos

```sql
CREATE TABLE user (
    id INTEGER PRIMARY KEY,
    name TEXT NOT NULL,
    nickname TEXT,           -- NULL permitido (Optional[str])
    age INTEGER,             -- NULL permitido (Optional[int])
    status TEXT NOT NULL     -- NULL no permitido (str, no Optional)
);
```

## Optional con Tipos Complejos

```python
from pygo import model, Optional, Array

@model
class Profile:
    tags: Optional[Array[str]] = None  # Arreglo opcional
    metadata: Optional[dict] = None    # Mapa/dict opcional
```

## Validación

Los campos Optional se validan en tiempo de compilación:

```python
user = User(name="Alice", age=30)

# Válido — age es Optional[int], 30 es un int
user.age = 31

# Inválido — el transpiler rechaza esto (str no es int)
# user.age = "thirty"  # Error de compilación

# Asignar a None siempre es válido para Optional[T]
user.age = None
```

## Mejores Prácticas

- Usa `Optional[T]` explícitamente cuando un campo pueda ser nulo
- Usa `T` (sin Optional) cuando un campo siempre debe tener un valor
- Siempre proporciona valores por defecto sensatos para campos opcionales cuando sea posible
- Prefiere `Optional[str] = None` en lugar de `str = None` para claridad
- Prefiere `Optional` sobre tipos unión con `None` (ej. `T | None`)

## Migración desde Python

Si tienes código Python existente con `Union[T, None]` o `T | None`:

```python
# Sintaxis antigua de Python (todavía funciona)
nickname: str | None = None
age: Union[int, None] = None

# PyGo preferido (explícito y claro)
nickname: Optional[str] = None
age: Optional[int] = None
```

El transpiler maneja ambos, pero `Optional[T]` es el estilo recomendado para nuevos proyectos de PyGo.
