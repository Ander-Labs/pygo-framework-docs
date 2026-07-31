---
title: Tipos Enum
description: Soporte de enums con validación en tiempo de compilación en PyGo.
---

# Tipos Enum

PyGo proporciona soporte nativo para tipos enumerados (`enum`) con validación en tiempo de compilación. Los enums se definen en el DSL `.pgo` y se transpilan mecánicamente a código Go y Python idiomático.

## Definir un Enum

### Enums respaldados por cadena (por defecto)

```pgo
enum Status:
  active
  inactive
  pending
```

### Enums numéricos

```pgo
enum Role:
  admin=1
  author=2
  reader=3
```

## Código Generado

### Go
```go
type Status string

const (
    StatusActive   Status = "active"
    StatusInactive Status = "inactive"
    StatusPending  Status = "pending"
)

type Role int

const (
    RoleAdmin  Role = 1
    RoleAuthor Role = 2
    RoleReader Role = 3
)
```

### Python
```python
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

## Usar Enums en Modelos

```pgo
enum Status:
  active
  inactive

model User:
  id: UUID
  name: String
  status: Status
  role: Role
```

## Validación de Enums

Los enums se validan en **tiempo de compilación**:

```pgo
model Post:
  title: String
  status: Status

# Válido
post = Post(title="Hello", status=Status.published)

# Inválido — error de compilación (no es un valor válido de Status)
# post = Post(title="Hello", status="published")
```

## Representación en Base de Datos

Por defecto, PyGo almacena los enums como su **valor de cadena** en la base de datos:

```sql
CREATE TABLE user (
    id UUID PRIMARY KEY,
    name TEXT NOT NULL,
    status TEXT NOT NULL,  -- almacena "active", "inactive", "pending"
    role INTEGER          -- almacena 1, 2, 3 (para enums numéricos)
);
```

## Mejores Prácticas

- Usa enums respaldados por cadena para valores legibles por humanos
- Usa enums numéricos para eficiencia de almacenamiento
- Siempre usa la constante del enum, nunca cadenas crudas
