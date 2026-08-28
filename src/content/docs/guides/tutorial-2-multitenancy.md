---
title: Tutorial 2 — Multi-Tenancy with Auth
description: Build tenant isolation in PyGo using a Python domain module and Go middleware.
---

# Tutorial 2 — Multi-Tenancy with Auth

This tutorial builds a minimal multi-tenant app: each request is resolved to a
tenant, and data access is scoped accordingly. PyGo's split lets the **Go web
layer** do tenant detection and the **Python domain layer** enforce isolation.

## What you'll build

- Tenant detection from a subdomain or header (Go middleware).
- A Python module that resolves the tenant and scopes queries.
- A protected route that rejects unknown tenants.

## 1. Python tenant registry

```python
# app/modules/tenancy/app/tenancy.py
TENANTS = {
    "acme": {"name": "Acme Corp", "plan": "pro"},
    "globex": {"name": "Globex", "plan": "free"},
}

def resolve_tenant(slug: str) -> dict | None:
    return TENANTS.get(slug)
```

## 2. Go middleware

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

## 3. Protected handler

```go
func Dashboard(w http.ResponseWriter, r *http.Request) {
    tenant := r.Context().Value("tenant").(map[string]any)
    fmt.Fprintf(w, "Welcome to %s (%s plan)", tenant["name"], tenant["plan"])
}
```

## How isolation works

Tenant resolution happens once at the edge (Go). The resolved tenant travels in the
request context and is passed to Python on every `pygo.Call`, so the domain layer
never has to re-detect it. Scope all data access by `tenant["slug"]`.

## Notes

- For production, load tenants from the database, not a dict.
- Put the JWT/session check before tenant resolution so you resolve the tenant
  from the authenticated user, not a spoofable header.
