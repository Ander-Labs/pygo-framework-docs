---
title: Bienvenido a PyGo
description: Bienvenido a la documentación de PyGo Framework. PyGo es un framework full-stack monolítico ultraligero Go+Python+HTMX con DSL isomórfico y generación de código 1:1.
---
import { Card, CardGrid } from '@astrojs/starlight/components';

# Bienvenido al Framework PyGo

**PyGo** es un framework full-stack monolítico ultraligero construido sobre Go + Python + HTMX. Cuenta con un DSL `.pgo` isomórfico que genera mecánicamente código Python 1:1 (`gen_py`) y código Go (`gen_go`), con interoperabilidad vía MessagePack sobre Sockets de Dominio Unix (UDS).

## Filosofía

PyGo se basa en un principio simple: **usa solo lo nativo de Go y Python stdlib**. Sin frameworks pesados, sin bloat. Solo `net/http`, `database/sql`, y la biblioteca estándar de Python — combinados con HTMX para UI impulsada por el servidor.

## Novedades en v1.0.0

Las siguientes características críticas están completas:

- **Enum Types** — Enums type-safe con validación en tiempo de compilación
- **ForeignKey & JOINs** — Generación automática de JOINs y manejo de relaciones
- **Array[T]** — Tipos de arreglo genéricos con seguridad de tipos completa
- **Map[K]V** — Tipos de mapa genéricos con restricciones de clave-valor
- **Optional** — Nulidad explícita sin ambigüedad de `None`
- **UUID / Email / DateTime** — Tipos escalares validados en tiempo de compilación

## Roadmap

Las siguientes características están congeladas hasta v1.0.0:

- Reportes PDF/Excel
- WebSockets
- i18n
- Observabilidad
- Testing avanzado
- Documentación profesional
- Marketplace/Registry
- PyGo Cloud
- Extensiones IDE
- File Upload
- Asset Pipeline

## Próximos Pasos

<CardGrid stagger>
<Card title="Comenzar" icon="rocket" href="/es/guides/getting-started">
  Instala PyGo y construye tu primera aplicación full-stack en menos de 5 minutos.
</Card>
<Card title="Instalación" icon="package" href="/es/guides/installation">
  Guía completa de instalación para todas las plataformas.
</Card>
<Card title="Arquitectura" icon="globe" href="/es/guides/architecture">
  Entiende cómo funciona el monolito Go+Python+HTMX de PyGo.
</Card>
<Card title="Conceptos Clave" icon="document" href="/es/guides/core-concepts">
  Aprende sobre el DSL .pgo, generación de código e inter-operabilidad MessagePack.
</Card>
</CardGrid>
