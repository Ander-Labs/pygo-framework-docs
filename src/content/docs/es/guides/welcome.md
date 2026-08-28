---
title: Bienvenido a PyGo
description: Bienvenido a la documentación del PyGo Framework. PyGo es un framework web ultraligero de doble lenguaje — Go se encarga de la capa web, Python de la capa de dominio, comunicándose a través de un UDS local con MessagePack.
---

# Bienvenido al PyGo Framework

**PyGo** es un framework web ultraligero, monolítico pero modular, que permite a cada lenguaje hacer lo que mejor sabe hacer:

- **Go** se encarga de la capa HTTP/web — rápido, diminuto, un único binario estático, usando solo el paquete nativo `net/http`.
- **Python** se encarga de la capa de dominio/lógica de negocio — expresivo, usando solo la biblioteca estándar de Python.
- Se comunican entre sí a través de un **Unix Domain Socket (UDS) local** usando **MessagePack** — sub-milisegundo, sin red, sin costo de serialización.

## ¿Por qué PyGo?

PyGo se construye sobre un principio: **usa solo lo nativo de la stdlib de Go y Python**. Cero frameworks pesados, cero inflación. Solo `net/http`, `database/sql` y la biblioteca estándar de Python.

- **Un solo proceso.** Sin microservicios, sin orquestación de contenedores. `pygo dev` ejecuta un supervisor de Go que arranca el runtime de Python sobre UDS.
- **Binario único.** `pygo build --embed-python` integra Python en un solo archivo desplegable.
- **DX simple.** Escribe rutas en Go y lógica de dominio en Python; llama a Python desde Go a través de la capa de interoperabilidad y obtén resultados de vuelta.

## Inicio rápido

```bash
# Instalar la CLI (Linux / macOS / Windows)
curl -sL https://raw.githubusercontent.com/PyGo-Labs/pygo-framework/main/install.sh | bash

# Generar, desarrollar, desplegar
pygo new myapp
cd myapp
pygo dev
```

Abre http://127.0.0.1:8080 en tu navegador.

> Versión estable actual: **v2.2.4** (requiere Go 1.26.6+ y Python 3.11+).

## Dónde ir a continuación

- **[Introducción](/guides/getting-started/)** — instala PyGo y construye tu primera app.
- **[Arquitectura](/guides/architecture/)** — entiende cómo funciona la división Go/Python.
- **[Conceptos centrales](/guides/core-concepts/)** — módulos, `pygo.toml` y la interoperabilidad UDS.
- **[Referencia de la CLI](/reference/cli/)** — cada comando de `pygo`.
