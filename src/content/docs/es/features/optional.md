---
title: Tipos Opcionales (Optional)
description: Nulidad explícita con sintaxis String? en PyGo.
---

# Tipos Opcionales (Optional)

PyGo proporciona manejo explícito de nulidad a través de la sintaxis `Type?`. A diferencia de `None` en Python, que puede ser ambiguo (¿es un valor faltante o un valor intencionalmente sin establecer?), `Type?` de PyGo hace la nulidad explícita, verificada en tiempo de compilación, y transpilada consistentemente tanto a Go como a Python.

## Uso Básico

```pgo
model User:
  name: String
  nickname: String?          # Optional (nullable), defaults to None
  age: Int?                  # Optional (nullable), no default
  updated: DateTime?          # Optional DateTime
```

## Optional vs Default

```pgo
model User:
  # Este campo DEBE proporcionarse (no se permite nulo)
  name: String

  # Este campo puede ser nulo, por defecto None
  nickname: String?

  # Este campo puede ser nulo, debe proporcionarse explícitamente
  age: Int?

  # Este campo tiene un valor por defecto pero NO es nulable
  status: String = "active"
```

## Código Generado

**Go:**
```go
type User struct {
    Name     string     // no nulable
    Nickname *string    // puntero para nulable (Optional)
    Age      *int       // puntero para nulable (Optional)
    Status   string     // no nulable, tiene valor por defecto
    Updated  *time.Time // puntero para DateTime nulable
}
```

**Python:**
```python
from typing import Optional
from datetime import datetime

class User(BaseModel):
    name: str
    nickname: Optional[str] = None
    age: Optional[int]
    status: str = "active"
    updated: Optional[datetime] = None
```

## Representación en Base de Datos

```sql
CREATE TABLE user (
    id INTEGER PRIMARY KEY,
    name TEXT NOT NULL,
    nickname TEXT,           -- NULL permitido (String?)
    age INTEGER,             -- NULL permitido (Int?)
    status TEXT NOT NULL     -- NULL no permitido (String = "active")
);
```

## Optional con Tipos Complejos

```pgo
model Profile:
  tags: Array[String]?      # Arreglo opcional
  metadata: Map[String, String]?  # Mapa opcional
  config: Config?            # Referencia de modelo opcional
```

## Validación

Los campos Optional se validan en tiempo de compilación:

```pgo
user = User(name="Alice", age=30)

# Válido — age es Int?, 30 es un Int
user.age = 31

# Válido — asignar a None siempre es válido para tipos Optional
user.age = None
```

## Mejores Prácticas

- Usa `Type?` explícitamente cuando un campo pueda ser nulo
- Usa `Type` (sin `?`) cuando un campo siempre debe tener un valor
- Siempre proporciona valores por defecto sensatos para campos opcionales cuando sea posible
- Usa `String?` en lugar de `String = None` para claridad
- Prefiere la sintaxis `?` sobre `Optional[T]` para nuevos proyectos

## Migración desde Versiones Anteriores

```pgo
# Estilo antiguo (todavía soportado, pero no recomendado)
name: Optional[String]

# Nuevo estilo (recomendado)
name: String?
```

Ambos generan el mismo código — Go `*T` y Python `Optional[T]`.
