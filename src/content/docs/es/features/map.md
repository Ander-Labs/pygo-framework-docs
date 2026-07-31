---
title: Map[K]V
description: Tipos de mapa genéricos con restricciones de clave-valor en PyGo.
---

# Map[K]V

PyGo proporciona soporte de primera clase para tipos de mapa genéricos usando la sintaxis `Map[K, V]`. Los mapas son type-safe en tiempo de compilación y se transpilan mecánicamente a `map[K]V` de Go y `dict[K, V]` de Python de forma idiomática.

## Uso Básico

```python
from pygo import model, Map

@model
class Config:
    app_name: str
    settings: Map[str, str]      # Mapa de claves str a valores str
    thresholds: Map[str, int]    # Mapa de claves str a valores int
```

## Valores de Modelo

```python
@model
class User:
    name: str

@model
class Team:
    name: str
    members: Map[str, User]  # Mapa de IDs de usuario a objetos User
```

## Mapas Anidados

```python
@model
class MultiTenantConfig:
    data: Map[str, Map[str, str]]  # Mapa 2D de cadenas
```

## Seguridad de Tipos

Los mapas se validan en tiempo de compilación:

```python
config = Config(
    app_name="MyApp",
    settings={"theme": "dark", "lang": "en"},
    thresholds={"max_retries": 3, "timeout": 30}
)

# Válido — accediendo a una clave del tipo correcto
theme = config.settings["theme"]

# Inválido — error de tipo de clave (el transpiler lo rechaza en tiempo de compilación)
# config.settings[123]  # Error: 123 no es un str
```

## Código Generado

**Go:**
```go
type Config struct {
    AppName   string            `json:"app_name"`
    Settings  map[string]string `json:"settings"`
    Thresholds map[string]int    `json:"thresholds"`
}
```

**Python:**
```python
from typing import Dict

class Config(BaseModel):
    app_name: str
    settings: Dict[str, str]
    thresholds: Dict[str, int]
```

## Representación en Base de Datos

Los mapas se almacenan en la base de datos de la siguiente manera:

- **PostgreSQL**: Columna tipo `JSONB`
- **SQLite**: `TEXT` (codificado en JSON)

```sql
CREATE TABLE config (
    id INTEGER PRIMARY KEY,
    app_name TEXT NOT NULL,
    settings JSONB,
    thresholds JSONB
);
```

## Operaciones con Mapas

PyGo soporta las siguientes operaciones con mapas:

### Insertar/Actualizar

```python
config.settings["theme"] = "light"
```

### Obtener con Valor por Defecto

```python
theme = config.settings.get("theme", "dark")
```

### Eliminar (Delete)

```python
del config.settings["theme"]
```

### Contener (Contains Check)

```python
if "theme" in config.settings:
    print(config.settings["theme"])
```

### Claves / Valores / Elementos

```python
keys = config.settings.keys()      # ["app_name", "theme"]
values = config.settings.values()  # ["MyApp", "dark"]
items = config.settings.items()    # [("app_name", "MyApp"), ("theme", "dark")]
```

## Mapas Nulos

Usa `Optional[Map[K, V]]` para mapas nulos:

```python
from pygo import model, Map, Optional

@model
class Config:
    app_name: str
    settings: Optional[Map[str, str]] = None  # Puede ser NULL
```

## Mejores Prácticas

- Usa `Map[str, str]` para configuración flexible de clave-valor
- Usa `Map[str, Model]` para tablas de búsqueda y colecciones indexadas
- Usa `Map[str, Map[str, V]]` con moderación — considera aplanar la estructtura
- Siempre proporciona mapas vacíos por defecto para evitar problemas con `nil`/`null`
