---
title: Comenzando con PyGo
description: Instala PyGo y construye tu primera aplicación full-stack en menos de 5 minutos.
---

# Comenzando

Esta guía te ayudará a configurar PyGo y construir tu primera aplicación.

## Requisitos Previos

- **Go 1.22+** — para el runtime de Go y el servidor HTTP nativo
- **Python 3.11+** — para el runtime de Python y ejecución stdlib
- **pnpm 9+** — para gestión de paquetes

## Instalación

### Opción 1: Desde PyPI (runtime Go + transpiler Python)

```bash
pip install pygo-framework
```

### Opción 2: Desde el código fuente (desarrollo)

```bash
git clone https://github.com/Ander-Labs/pygo-framework.git
cd pygo-framework
pnpm install
go build -o pygo ./cmd/pygo
```

## Crea Tu Primer Proyecto

```bash
pygo init myapp
cd myapp
pygo serve
```

Esto crea un nuevo proyecto PyGo con la siguiente estructura:

```
myapp/
├── app.pgo        # Tu punto de entrada DSL isomórfico
├── models/        # Modelos de datos
├── routes/        # Rutas HTTP
└── views/         # Plantillas HTMX
```

## Tu Primer Archivo `.pgo`

Crea `app.pgo`:

```python
from pygo import App, route, render

app = App()

@route("/")
def index():
    return render("index", title="My App")

if __name__ == "__main__":
    app.run()
```

Luego ejecuta:

```bash
pygo dev app.pgo --port 8080
```

Abre [http://localhost:8080](http://localhost:8080) en tu navegador.

## Qué Sigue?

- [Guía de Arquitectura](/es/guides/architecture) — entiende cómo funciona PyGo
- [Conceptos Clave](/es/guides/core-concepts) — aprende el DSL .pgo
- [Referencia de Características](/es/features/enum) — explora características tipadas
