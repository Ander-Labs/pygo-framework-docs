---
title: UUID, Email & DateTime
description: Tipos escalares validados — UUID, Email, DateTime, URL, Phone, Decimal en PyGo.
---

# UUID, Email, DateTime y Otros Escalares

PyGo proporciona tipos escalares validados integrados para casos de uso comunes:

- **UUID**: Identificador Único Universal (v4 por defecto)
- **Email**: Dirección de correo electrónico conforme a RFC 5322
- **DateTime**: Fecha y hora ISO 8601 con conciencia de zona horaria
- **URL**: URL validada
- **Phone**: Número de teléfono validado
- **Decimal**: Tipo decimal para cálculos precisos

Todos los tipos escalares se validan en **tiempo de compilación** y generan código Go y Python idiomático.

## UUID

### Definición

```pgo
model User:
  id: UUID          # UUID v4 auto-generado
  name: String
```

### Código Generado

**Go:**
```go
type User struct {
    ID   string  `json:"id"`
    Name string  `json:"name"`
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

```pgo
model Contact:
  email: Email
  name: String
```

### Validación

Los correos se validan en tiempo de compilación:

```pgo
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
    Email string `json:"email"`
    Name  string `json:"name"`
}
```

**Python:**
```python
class Contact(BaseModel):
    email: str  # validado al asignar
    name: str
```

## DateTime

### Definición

```pgo
model Event:
  title: String
  started_at: DateTime
  ended_at: DateTime?
```

### Marcas de Tiempo Automáticas

```pgo
model Article:
  title: String
  created: DateTime = now()    # Establecido al crear
  updated: DateTime?           # Optional, actualizado manualmente
```

### Manejo de Zonas Horarias

Todos los campos `DateTime` almacenan fechas con zona horaria en UTC por defecto:

```pgo
event = Event(
    title="Launch",
    started_at="2024-01-15T09:00:00+05:00"  # Con zona horaria
)

# Almacenado internamente como UTC
# event.started_at → 2024-01-15 04:00:00 UTC
```

### Código Generado

**Go:**
```go
import "time"

type Event struct {
    Title    string
    StartedAt time.Time
    EndedAt   *time.Time
}
```

**Python:**
```python
from datetime import datetime

class Event(BaseModel):
    title: str
    started_at: datetime
    ended_at: Optional[datetime] = None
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

## URL

### Definición

```pgo
model Website:
  url: URL
  name: String
```

URL validada (ej. `https://example.com/path`).

## Phone

### Definición

```pgo
model Contact:
  phone: Phone
  name: String
```

Número de teléfono validado (ej. `+1-555-123-4567`).

## Decimal

### Definición

```pgo
model Product:
  name: String
  price: Decimal
```

Tipo decimal para cálculos financieros precisos.

### Código Generado

**Go:**
```go
type Product struct {
    Name  string
    Price string  // Decimal almacenado como string para precisión
}
```

**Python:**
```python
from decimal import Decimal

class Product(BaseModel):
    name: str
    price: Decimal
```

## Combinado con Otros Tipos

### Escalares Opcionales

```pgo
model Profile:
  user_id: UUID
  secondary_email: Email? = None
  last_login: DateTime? = None
```

### Arreglo de Escalares

```pgo
model Group:
  name: String
  member_ids: Array[UUID]
```

## Resumen de Formatos

| Tipo      | Tipo Python       | Tipo Go    | Tipo DB        |
|-----------|-------------------|------------|----------------|
| `UUID`    | `uuid.UUID`       | `string`   | `UUID`         |
| `Email`   | `str` (validado)  | `string`   | `TEXT`         |
| `DateTime`| `datetime`        | `time.Time`| `TIMESTAMP`    |
| `URL`     | `str`             | `string`   | `TEXT`         |
| `Phone`   | `str`             | `string`   | `TEXT`         |
| `Decimal` | `Decimal`         | `string`   | `TEXT`         |

## Mejores Prácticas

- Siempre usa `UUID` como claves primarias — nunca enteros autoincrementales
- Valida correos en el nivel del modelo, no en la capa del controlador
- Almacena todas las fechas en UTC — convierte a hora local solo para mostrar
- Usa `Decimal` para valores monetarios o numéricos precisos
- Usa `Email?` para campos de correo opcionales
