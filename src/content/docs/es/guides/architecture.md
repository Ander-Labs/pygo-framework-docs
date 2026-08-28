---
title: Arquitectura de PyGo
description: Entiende cómo la capa web de Go y la capa de dominio de Python se comunican a través de un UDS local con MessagePack.
---

# Arquitectura

PyGo es un framework web **monolítico pero modular**. Un proceso, dos lenguajes, un socket.

## La división

| Preocupación       | Lenguaje | Qué hace                                                   |
|--------------------|----------|------------------------------------------------------------|
| Capa web / HTTP    | Go       | Sirve HTTP con el paquete nativo `net/http` (sin gin).     |
| Dominio / lógica   | Python   | Implementa la lógica de negocio con la biblioteca estándar de Python (sin SQLAlchemy). |
| Interoperabilidad  | ambos    | Se comunican a través de un Unix Domain Socket local usando MessagePack. |

La idea clave: **Go y Python nunca se hablan por la red.** Comparten un Unix Domain Socket (UDS) en la misma máquina y serializan las llamadas con MessagePack — binario, rápido, sub-milisegundo.

## Diagrama de secuencia

```text
 Navegador / cliente
        │  HTTP (net/http, Go nativo)
        ▼
┌──────────────────────────────┐
│  Capa web Go (entry.go)      │
│  - rutas, middleware, HTML   │
│  - llama a la lógica de dominio │
└──────────┬───────────────────┘
           │  Petición MessagePack
           │  sobre UDS local (storage/.pygo.sock)
           ▼
┌──────────────────────────────┐
│  Capa de dominio Python (main.py)│
│  - reglas de negocio, modelos     │
│  - solo stdlib de Python          │
│  - devuelve el resultado          │
└──────────┬───────────────────┘
           │  Respuesta MessagePack sobre UDS
           ▼
┌──────────────────────────────┐
│  Capa web Go                 │
│  - construye la respuesta HTTP│
└──────────┬───────────────────┘
           │  Respuesta HTTP
           ▼
     Navegador / cliente
```

## Cómo funciona `pygo dev`

`pygo dev` inicia un **supervisor de Go**. El supervisor:

1. Arranca el runtime de Python y se conecta a él sobre el UDS.
2. Sirve peticiones HTTP en Go.
3. Reenvía las llamadas de dominio a Python sobre MessagePack y transmite la respuesta de vuelta.
4. Observa los archivos fuente y recarga al cambiar (recarga en caliente).

Sin broker de mensajes aparte, sin gRPC, sin puerto TCP para la interop — solo un socket de sistema de archivos.

## Cómo funciona `pygo build`

```bash
# Binario estático único (solo Go)
pygo build

# Binario estático único con Python integrado
pygo build --embed-python
```

`pygo build --embed-python` integra el runtime de Python en el ejecutable único para que puedas desplegar un solo archivo sin instalación externa de Python.

## Módulos

Un módulo es un par de:

- Paquetes Go bajo `app/modules/<name>/` (lado web/HTTP)
- Código Python bajo `app/modules/<name>/app/` (lado de dominio)

El framework distribuye módulos internos (`core`, `auth`, `i18n`, `admin`, `notifications`, `ui`). Los módulos adicionales se registran en `pygo.toml` bajo `modules.installed` y se gestionan con `pygo module install`.

## Principios de diseño

1. **Solo nativo.** Go usa `net/http` + `database/sql`; Python usa la stdlib. Sin frameworks pesados.
2. **Interop local.** MessagePack sobre un UDS — rápido, seguro, sin exposición de red.
3. **Un proceso.** Un supervisor de Go es dueño del runtime de Python; el despliegue es un único binario.
4. **Modular.** Las funciones viven en `app/modules/*`, divididas en un lado Go y un lado Python.

## Siguientes pasos

- **[Conceptos centrales](/guides/core-concepts/)**
- **[Configuración](/reference/configuration/)**
- **[Referencia de la CLI](/reference/cli/)**
