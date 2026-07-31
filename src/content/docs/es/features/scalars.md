---
title: UUID, Email & DateTime
description: Tipos escalares validados — UUID, Email, DateTime en PyGo con validación en tiempo de compilación.
---

# UUID, Email & DateTime

PyGo proporciona tipos escalares validados integrados para casos de uso comunes:

- **UUID**: Identificador Único Universal (v4 por defecto)
- **Email**: Dirección de correo electrónico conforme a RFC 5322
- **DateTime**: Fecha y hora ISO 8601 con conciencia de zona horaria

Todos los tipos escalares se validan en **tiempo de compilación** y generan código Go y Python idiomático.

## UUID

### Definición

```python
from pygo import model
from uuid import UUID

@model
class User:
    id: UUID  # UUID v4 auto-generado
    name: str
```

### Versiones de UUID

```python
from pygo import model
from uuid import UUID

# Especificar versión de UUID (v4 es la predeterminada)
@model
class Device:
    device_id: UUID(v=4)  # v1, v3, v4, v5 soportados
    user: UUID(v=4)      # Clave foránea a User
```

### Código Generado

**Go:**
```go
import "github.com/google/uuid"

type User struct {
    ID   uuid.UUID `json:"id"`
    Name string    `json:"name"`
}
```

**Python:**
```python
import uuid

class User(BaseModel):
    id: uuid.UUID
    name: str
```

### Representación en Base de Datos

```sql
CREATE TABLE user (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL
);
```

## Email

### Definición

```python
from pygo import model
from email import Email

@model
class Contact:
    email: Email
    name: str
```

### Validación

Los correos se validan en tiempo de compilación:

```python
# Válido
contact = Contact(email="user@example.com", name="Alice")

# Inválido — error de compilación
# contact = Contact(email="not-an-email", name="Bob")
```

Formato: `local-part@dominio` (conforme a RFC 5322)

### Código Generado

**Go:**
```go
type Contact struct {
    Email string `json:"email"` // validado en tiempo de ejecución
    Name  string `json:"name"`
}
```

**Python:**
```python
from email_validator import validate_email

class Contact(BaseModel):
    email: str  # validado al asignar
    name: str
```

## DateTime

### Definición

```python
from pygo import model
from datetime import DateTime

@model
class Event:
    title: str
    started_at: DateTime  # ISO 8601 con zona horaria
    ended_at: DateTime
```

### Marcas de Tiempo Automáticas

```python
from pygo import model
from datetime import DateTime

@model
class Article:
    title: str
    created_at: DateTime(auto_now_add=True)   # Establecido al crear
    updated_at: DateTime(auto_now=True)       # Actualizado en cada guardado
```

### Manejo de Zonas Horarias

Todos los campos `DateTime` almacenan fechas con zona horaria en UTC por defecto:

```python
event = Event(
    title="Launch",
    started_at="2024-01-15T09:00:00+05:00",  # Con zona horaria
    ended_at="2024-01-15T17:00:00+05:00"
)

# Almacenado internamente como UTC
# event.started_at → 2024-01-15 04:00:00+00:00
```

### Código Generado

**Go:**
```go
import "time"

type Event struct {
    Title    string    `json:"title"`
    StartedAt time.Time `json:"started_at"`
    EndedAt   time.Time `json:"ended_at"`
}
```

**Python:**
```python
from datetime import datetime

class Event(BaseModel):
    title: str
    started_at: datetime
    ended_at: datetime
```

### Representación en Base de Datos

```sql
CREATE TABLE event (
    id INTEGER PRIMARY KEY,
    title TEXT NOT NULL,
    started_at TIMESTAMP WITH TIME ZONE,
    ended_at TIMESTAMP WITH TIME ZONE
);
```

## Combinado con Otros Tipos

### Escalares Opcionales

```python
from pygo import model, Optional
from uuid import UUID
from email import Email
from datetime import DateTime

@model
class Profile:
    user_id: UUID
    secondary_email: Optional[Email] = None
    last_login: Optional[DateTime] = None
```

### Arreglo de Escalares

```python
from pygo import model, Array
from uuid import UUID

@model
class Group:
    name: str
    member_ids: Array[UUID]  # Arreglo de UUIDs
```

## Mejores Prácticas

- Siempre usa `UUID` como claves primarias — nunca enteros autoincrementales
- Usa `DateTime(auto_now_add=True)` y `DateTime(auto_now=True)` para auditorías
- Valida correos en el nivel del modelo, no en la capa del controlador
- Almacena todas las fechas en UTC — convierte a hora local solo para mostrar
- Usa `Optional[DateTime]` para campos que puedan no tener valor aún (ej. `last_login`)

## Resumen de Formatos

| Tipo      | Tipo Python       | Tipo Go    | Tipo DB              |
|-----------|-------------------|------------|----------------------|
| `UUID`    | `uuid.UUID`       | `uuid.UUID`| `UUID`              |
| `Email`   | `str` (validado)  | `string`   | `TEXT`              |
| `DateTime`| `datetime`        | `time.Time`| `TIMESTAMP`         |
