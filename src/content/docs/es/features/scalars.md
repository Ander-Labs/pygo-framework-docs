---
title: UUID, Email y DateTime
description: Tipos escalares validados en la capa de dominio de PyGo (UUID, Email, DateTime, URL, Phone, Decimal).
---

# UUID, Email, DateTime y otros escalares

PyGo modela los tipos escalares comunes en la **capa de dominio Python**. No hay un DSL
que "genera" estos — usas los tipos estándar de Python y validas en el
límite (parsing de la petición, construcción del modelo).

## UUID

```python
import uuid
from dataclasses import dataclass

@dataclass
class User:
    id: uuid.UUID
    name: str

user = User(id=uuid.uuid4(), name="Ada")
```

Se persiste como `UUID` (Postgres) o `TEXT` (SQLite) con un valor v4.

## Email

Valida con un pequeño helper o una librería de validación en el límite:

```python
import re

EMAIL_RE = re.compile(r"^[^@\s]+@[^@\s]+\.[^@\s]+$")

def valid_email(value: str) -> bool:
    return bool(EMAIL_RE.match(value))
```

## DateTime

Usa `datetime` con zona horaria y almacena en UTC:

```python
from datetime import datetime, timezone

now = datetime.now(timezone.utc)
```

## URL / Phone

`str` plano validado por regex o un helper de validación, mismo patrón que el email.

## Decimal

Usa `decimal.Decimal` para dinero — nunca `float`:

```python
from decimal import Decimal

price = Decimal("19.99")
```

## Resumen de tipos

| Concepto | Tipo Python | Notas |
|---------|-------------|-------|
| `UUID` | `uuid.UUID` | claves primarias v4 |
| `Email` | `str` (validado) | validar en el límite |
| `DateTime` | `datetime` (con tz) | almacenar en UTC |
| `URL` | `str` | validar esquema+host |
| `Phone` | `str` | E.164 recomendado |
| `Decimal` | `Decimal` | dinero/precisión |

## Buenas prácticas

- Usa claves primarias `UUID` en lugar de enteros autoincrementales.
- Valida emails/escalares en el límite del modelo, no en lo profundo de los controladores.
- Almacena todos los datetime en UTC; convierte a local solo para mostrar.
- Usa `Decimal` para valores monetarios.
