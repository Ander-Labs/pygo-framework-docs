---
title: Tutorial 2 — Multi-tenancy con Auth
description: Construye aislamiento de tenant en PyGo usando un módulo de dominio Python y middleware de Go.
---

# Tutorial 2 — Multi-Tenancy con Auth

Este tutorial construye una app multi-tenant mínima: cada petición se resuelve a un
tenant, y el acceso a datos se acota en consecuencia. La división de PyGo permite que la **capa web
de Go** haga la detección del tenant y la **capa de dominio Python** aplique el aislamiento.

## Qué vas a construir

- Detección del tenant desde un subdominio o cabecera (middleware de Go).
- Un módulo Python que resuelve el tenant y acota las consultas.
- Una ruta protegida que rechaza tenants desconocidos.

## 1. Registro de tenants en Python

```python
# app/modules/tenancy/app/tenancy.py
TENANTS = {
    "acme": {"name": "Acme Corp", "plan": "pro"},
    "globex": {"name": "Globex", "plan": "free"},
}

def resolve_tenant(slug: str) -> dict | None:
    return TENANTS.get(slug)
```

## 2. Middleware de Go

```go
func TenantMiddleware(next http.Handler) http.Handler {
    return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
        slug := r.Header.Get("X-Tenant")
        t := pygo.Call("tenancy.resolve_tenant", slug)
        if t == nil {
            http.Error(w, "unknown tenant", 403)
            return
        }
        ctx := context.WithValue(r.Context(), "tenant", t)
        next.ServeHTTP(w, r.WithContext(ctx))
    })
}
```

## 3. Handler protegido

```go
func Dashboard(w http.ResponseWriter, r *http.Request) {
    tenant := r.Context().Value("tenant").(map[string]any)
    fmt.Fprintf(w, "Welcome to %s (%s plan)", tenant["name"], tenant["plan"])
}
```

## Cómo funciona el aislamiento

La resolución del tenant ocurre una vez en el borde (Go). El tenant resuelto viaja en el
contexto de la petición y se pasa a Python en cada `pygo.Call`, así la capa de dominio
nunca tiene que volver a detectarlo. Acota todo el acceso a datos por `tenant["slug"]`.

## Notas

- Para producción, carga los tenants desde la base de datos, no desde un dict.
- Pon la comprobación de JWT/sesión antes de la resolución del tenant para que resuelvas el tenant
  a partir del usuario autenticado, no de una cabecera falsificable.
