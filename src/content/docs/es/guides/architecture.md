---
title: Arquitectura de PyGo
description: Entiende cómo funciona el monolito Go+Python+HTMX de PyGo bajo el capó.
---

# Arquitectura

PyGo es un **framework full-stack monolítico** que combina el rendimiento de Go con la flexibilidad de Python, todo detrás de un DSL isomórfico unificado.

## Vista General de la Arquitectura

```
┌─────────────────────────────────────────────────────┐
│                    Navegador Cliente                 │
│  (UI impulsada por HTMX, sin framework JS cliente)   │
└──────────────┬──────────────────────────────────────┘
               │ HTTP (net/http)
┌──────────────▼──────────────────────────────────────┐
│               Runtime Go (servidor net/http)          │
│  - Servidor HTTP nativo (sin Gin, sin Echo)          │
│  - database/sql para drivers SQL                     │
│  - Codificador/decodificador MessagePack             │
│  - Cliente de Socket de Dominio Unix (UDS)           │
└──────────────┬──────────────────────────────────────┘
               │ MessagePack sobre UDS
┌──────────────▼──────────────────────────────────────┐
│              Runtime Python (intérprete)               │
│  - Python stdlib únicamente (sin Django, sin Flask)  │
│  - gen_py: código Python 1:1 desde DSL .pgo          │
│  - gen_go: código Go mecánico desde DSL .pgo         │
│  - Visitor AST para transpilación                    │
└──────────────┬──────────────────────────────────────┘
               │ Consultas de base de datos (database/sql)
┌──────────────▼──────────────────────────────────────┐
│               Base de Datos (PostgreSQL/SQLite)       │
│  - SQL estándar con generación automática de JOINs   │
│  - Manejo de relaciones ForeignKey                    │
└─────────────────────────────────────────────────────┘
```

## Componentes Clave

### 1. DSL `.pgo`

El archivo `.pgo` es la única fuente de verdad. Es **isomórfico a Python** — lo que significa:

- `gen_py`: Genera código Python **1:1** (sintaxis e semántica idénticas)
- `gen_go`: Genera **mecánicamente** código Go (traducción determinista)

### 2. Visitor AST (Transpiler)

El transpiler usa un visitor de AST de Python para:

1. Parsear el archivo `.pgo` en un AST de Python
2. Generar código Python 1:1 (`gen_py`)
3. Generar mecánicamente código Go (`gen_go`)

### 3. Runtime Go

- Sirve peticiones HTTP vía `net/http` (nativo, sin router externo)
- Administra conexiones de base de datos vía `database/sql` (nativo)
- Se comunica con Python vía **MessagePack sobre UDS**

### 4. Runtime Python

- Ejecuta el código `gen_py` generado
- Maneja lógica de negocio, validación y conversión de tipos
- Usa **únicamente Python stdlib** — sin frameworks pesados

## Principios de Diseño

1. **Sin frameworks pesados**: Go usa `net/http` + `database/sql`; Python usa stdlib solamente.
2. **Isomorfismo 1:1**: El DSL `.pgo` se mapea directamente a Python y se convierte mecánicamente a Go.
3. **MessagePack + UDS interop**: Go y Python se comunican eficientemente vía protocolo binario sobre sockets Unix.
4. **HTMX-first UI**: HTML impulsado por el servidor con HTMX — ni React, Vue ni Svelte.
5. **DevX ultraligero**: Configuración mínima, iteración rápida, tipado seguro de extremo a extremo.

## Despliegue en Producción

Para producción, PyGo soporta:

- **PyOxidizer**: Empaqueta el runtime de Python en un solo binario de Go
- **Despliegue binario único**: Un ejecutable con intérprete Python embebido

## Próximos Pasos

- [Conceptos Clave](/es/guides/core-concepts)
- [Referencia de Características](/es/features/enum)
- [API Runtime](/reference/runtime-api)
