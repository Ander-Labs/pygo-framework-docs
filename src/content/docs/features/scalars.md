---
title: UUID, Email & DateTime
description: Validated scalar types — UUID, Email, DateTime in PyGo with compile-time validation.
---

# UUID, Email & DateTime

PyGo provides built-in validated scalar types for common use cases:

- **UUID**: Universally Unique Identifier (v4 by default)
- **Email**: RFC 5322-compliant email address
- **DateTime**: ISO 8601 datetime with timezone awareness

All scalar types are validated at **compile time** and generate idiomatic Go and Python code.

## UUID

### Definition

```python
from pygo import model
from uuid import UUID

@model
class User:
    id: UUID  # Auto-generated v4 UUID
    name: str
```

### UUID Versions

```python
from pygo import model
from uuid import UUID

# Specify UUID version (v4 is default)
@model
class Device:
    device_id: UUID(v=4)  # v1, v3, v4, v5 supported
    user: UUID(v=4)      # Foreign key to User
```

### Generated Code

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

### Database Representation

```sql
CREATE TABLE user (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL
);
```

## Email

### Definition

```python
from pygo import model
from email import Email

@model
class Contact:
    email: Email
    name: str
```

### Validation

Emails are validated at compile time:

```python
# Valid
contact = Contact(email="user@example.com", name="Alice")

# Invalid — compile-time error
# contact = Contact(email="not-an-email", name="Bob")
```

Format: `local-part@domain` (RFC 5322 compliant)

### Generated Code

**Go:**
```go
type Contact struct {
    Email string `json:"email"` // validated at runtime
    Name  string `json:"name"`
}
```

**Python:**
```python
from email_validator import validate_email

class Contact(BaseModel):
    email: str  # validated on assignment
    name: str
```

## DateTime

### Definition

```python
from pygo import model
from datetime import DateTime

@model
class Event:
    title: str
    started_at: DateTime  # ISO 8601 with timezone
    ended_at: DateTime
```

### Auto-generated Timestamps

```python
from pygo import model
from datetime import DateTime

@model
class Article:
    title: str
    created_at: DateTime(auto_now_add=True)   # Set on creation
    updated_at: DateTime(auto_now=True)       # Updated on every save
```

### Timezone Handling

All `DateTime` fields store timezone-aware datetimes in UTC by default:

```python
event = Event(
    title="Launch",
    started_at="2024-01-15T09:00:00+05:00",  # Timezone-aware
    ended_at="2024-01-15T17:00:00+05:00"
)

# Internally stored as UTC
# event.started_at → 2024-01-15 04:00:00+00:00
```

### Generated Code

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

### Database Representation

```sql
CREATE TABLE event (
    id INTEGER PRIMARY KEY,
    title TEXT NOT NULL,
    started_at TIMESTAMP WITH TIME ZONE,
    ended_at TIMESTAMP WITH TIME ZONE
);
```

## Combining with Other Types

### Optional Scalars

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

### Array of Scalars

```python
from pygo import model, Array
from uuid import UUID

@model
class Group:
    name: str
    member_ids: Array[UUID]  # Array of UUIDs
```

## Best Practices

- Always use `UUID` as primary keys — never auto-increment integers
- Use `DateTime(auto_now_add=True)` and `DateTime(auto_now=True)` for audit trails
- Validate emails at the model level, not at the controller layer
- Store all datetimes in UTC — convert to local time only for display
- Use `Optional[DateTime]` for fields that may not have a value yet (e.g., `last_login`)

## Format Summary

| Type      | Python Type       | Go Type    | DB Type              |
|-----------|-------------------|------------|----------------------|
| `UUID`    | `uuid.UUID`       | `uuid.UUID`| `UUID`              |
| `Email`   | `str` (validated) | `string`   | `TEXT`              |
| `DateTime`| `datetime`        | `time.Time`| `TIMESTAMP`         |
