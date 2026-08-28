---
title: Tutorial 3 — Trabajos en segundo plano (Queue)
description: Despacha y procesa trabajos en segundo plano en PyGo usando un worker Python y un despachador Go.
---

# Tutorial 3 — Trabajos en segundo plano

Este tutorial muestra un flujo de trabajos en segundo plano en PyGo: la **capa web Go** despacha un
trabajo, y un **worker Python** lo procesa de forma asíncrona sobre el mismo runtime UDS.

## Qué vas a construir

- Una ruta `POST /notify` (Go) que encola un trabajo.
- Un worker Python que procesa trabajos `send_email`.
- Una tarea `pygo run` que inicia el worker (o un bucle gestionado por el supervisor).

## 1. Handler de trabajo en Python

```python
# app/modules/jobs/app/worker.py
def handle_send_email(payload: dict) -> dict:
    to = payload["to"]
    subject = payload["subject"]
    # envía vía tu módulo mailer aquí
    return {"sent_to": to, "subject": subject}
```

## 2. Despachador de Go

```go
func Notify(w http.ResponseWriter, r *http.Request) {
    var body struct{ To, Subject string }
    json.NewDecoder(r.Body).Decode(&body)
    job := pygo.Call("jobs.dispatch", map[string]any{
        "name": "send_email",
        "payload": map[string]any{"to": body.To, "subject": body.Subject},
    })
    json.NewEncoder(w).Encode(job)
}
```

## 3. Bucle del worker

Ejecuta el worker con el ejecutor de tareas de la CLI:

```bash
pygo run jobs_worker
```

El worker extrae trabajos y llama al handler Python correspondiente. Como Python ya
se ejecuta en el runtime UDS, el handler se ejecuta en proceso — no hay intérprete
aparte que arrancar.

## Notas

- Mantén los payloads de trabajo pequeños y serializables (compatibles con MessagePack).
- Haz los handlers idempotentes: un trabajo puede reintentarse.
- Para colas respaldadas por Redis a escala, la misma llamada `jobs.dispatch` puede apuntar a
  un broker en lugar del runtime en proceso.
