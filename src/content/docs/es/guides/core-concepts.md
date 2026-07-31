---
title: Conceptos Clave
description: Aprende sobre el DSL .pgo, generación de código e inter-operabilidad MessagePack de PyGo.
---

# Conceptos Clave

Esta guía cubre los conceptos fundamentales de PyGo: el DSL `.pgo`, el pipeline de generación de código e la inter-operabilidad Go↔Python.

## El DSL `.pgo`

PyGo usa un archivo `.pgo` como única fuente de verdad. El DSL es **isomórfico a Python** — lo que significa:

- `gen_py`: Genera código Python **1:1** (sintaxis y semántica idénticas)
- `gen_go`: Genera **mecánicamente** código Go (traducción determinista)

Ejemplo de archivo `.pgo`:

```python
from pygo import App, route, model, field
from uuid import UUID

app = App()

@model
class User:
    id: UUID
    name: str
    email: str
    is_active: bool

@route("/")
def index():
    users = User.all()
    return users

if __name__ == "__main__":
    app.run(port=8080)
```

## Pipeline de Generación de Código

```
1. Escribir archivo .pgo
   ↓
2. Visitor AST parsea a AST de Python
   ↓
3. gen_py — salida Python 1:1
   ↓
4. gen_go — salida Go mecánica
   ↓
5. Runtime Go sirve HTTP vía net/http
   ↓
6. Runtime Python ejecuta lógica vía stdlib
   (interoperan vía MessagePack + UDS)
```

### gen_py: Salida Python 1:1

El archivo `.pgo` es código Python válido. `gen_py` produce **código Python idéntico** — sin transformaciones necesarias. Esto significa que tu IDE, linters y verificadores de tipos funcionan de inmediato.

### gen_go: Salida Go Mecánica

El paso `gen_go` traduce mecánicamente el AST `.pgo` a código Go. Esta traducción **no es heurística** — sigue reglas deterministas:

- Python `str` → Go `string`
- Python `int` → Go `int`
- Python `UUID` → Go `uuid.UUID`
- Python `class` → Go `struct`
- Python `def` → Go `func`

## MessagePack + UDS Inter-operabilidad

El runtime Go y el runtime Python se comunican vía **MessagePack sobre Sockets de Dominio Unix (UDS)**:

```
Go (handler de net/http)
  → Codificar MessagePack
  → Escribir al socket UDS
  → Python lee del socket UDS
  → Decodificar MessagePack
  → Ejecutar lógica de negocio (stdlib únicamente)
  → Devolver resultado vía UDS → Go → respuesta HTTP
```

Beneficios:

- **Rendimiento**: Protocolo binario, sin overhead JSON
- **Seguridad**: Sockets Unix, sin exposición de red
- **Simplicidad**: Interfaz estilo `database/sql` estándar para llamadas a Python

## Sistema de Tipos

PyGo extiende el sistema de tipos de Python con tipos validados en tiempo de compilación:

| Tipo PyGo       | Equivalente Python    | Equivalente Go         |
|-----------------|----------------------|------------------------|
| `UUID`          | `uuid.UUID`          | `uuid.UUID`            |
| `Email`         | `str` (validado)     | `string` (validado)    |
| `DateTime`      | `datetime.datetime`  | `time.Time`            |
| `Array[T]`      | `list[T]`            | `[]T`                  |
| `Map[K, V]`     | `dict[K, V]`         | `map[K]V`              |
| `Optional[T]`   | `T | None`           | `*T`                   |
| `Enum`          | `enum.Enum`          | `type ... int`         |

## Próximos Pasos

- [Guía de Arquitectura](/es/guides/architecture)
- [Instalación](/es/guides/installation)
- [Característica: Enum Types](/es/features/enum)
