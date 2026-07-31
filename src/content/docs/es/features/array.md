---
title: Array[T]
description: Tipos de arreglo genéricos con seguridad de tipos completa en PyGo.
---

# Array[T]

PyGo proporciona soporte de primera clase para tipos de arreglo genéricos usando la sintaxis `Array[T]`. Los arreglos son type-safe en tiempo de compilación y se transpilan mecánicamente a slices de Go y listas de Python de forma idiomática.

## Uso Básico

```python
from pygo import model, Array

@model
class Team:
    name: str
    members: Array[str]  # Arreglo de cadenas
    scores: Array[int]   # Arreglo de enteros
```

## Arreglos Anidados

```python
@model
class Matrix:
    data: Array[Array[float]]  # Matriz 2D de flotantes
```

## Arreglos de Modelos

```python
@model
class User:
    name: str
    tags: Array[str]

@model
class Project:
    title: str
    users: Array[User]  # Arreglo de instancias de modelo
```

## Seguridad de Tipos

Los arreglos se validan en tiempo de compilación:

```python
team = Team(name="Alpha", members=["Alice", "Bob"])

# Válido
team.members.append("Charlie")

# Los arreglos preservan seguridad de tipos — no puedes agregar un int a Array[str]
# El transpiler genera código type-safe en Go y Python
```

## Código Generado

**Go:**
```go
type Team struct {
    Name   string   `json:"name"`
    Members []string `json:"members"`
    Scores []int    `json:"scores"`
}
```

**Python:**
```python
class Team(BaseModel):
    name: str
    members: list[str]
    scores: list[int]
```

## Representación en Base de Datos

Los arreglos se almacenan en la base de datos según el motor:

- **PostgreSQL**: Tipo nativo `ARRAY`
- **SQLite**: Arreglo codificado en JSON

```sql
-- PostgreSQL
CREATE TABLE team (
    id INTEGER PRIMARY KEY,
    name TEXT NOT NULL,
    members TEXT[],
    scores INTEGER[]
);
```

## Operaciones con Arreglos

PyGo proporciona un conjunto de operaciones que funcionan con arreglos tanto en Go como en Python:

### Agregar (Append)

```python
team.members.append("David")
```

### Extender (Extend)

```python
team.members.extend(["Eve", "Frank"])
```

### Filtrar (Filter)

```python
active_users = team.users.filter(active=True)
```

### Mapear (Map)

```python
names = team.users.map(lambda u: u.name)
```

### Longitud (Length)

```python
count = len(team.members)
```

## Arreglos Nulos

Usa `Optional[Array[T]]` para arreglos nulos:

```python
from pygo import model, Array, Optional

@model
class Team:
    name: str
    members: Optional[Array[str]] = None  # Puede ser NULL
```

## Mejores Prácticas

- Usa `Array[str]` para colecciones de cadenas homogéneas
- Usa `Array[Model]` para referencias embebidas a modelos
- Evita arreglos de arreglos para mejor compatibilidad con la base de datos
- Usa `Array[str]` con PostgreSQL para operaciones nativas de arreglos
