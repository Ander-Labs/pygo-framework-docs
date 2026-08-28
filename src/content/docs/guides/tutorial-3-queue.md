---
title: Tutorial 3 — Background Jobs (Queue)
description: Dispatch and process background jobs in PyGo using a Python worker and Go dispatch.
---

# Tutorial 3 — Background Jobs

This tutorial shows a background-job flow in PyGo: the **Go web layer** dispatches a
job, and a **Python worker** processes it asynchronously over the same UDS runtime.

## What you'll build

- A `POST /notify` route (Go) that enqueues a job.
- A Python worker that processes `send_email` jobs.
- A `pygo run` task that starts the worker (or a supervisor-managed loop).

## 1. Python job handler

```python
# app/modules/jobs/app/worker.py
def handle_send_email(payload: dict) -> dict:
    to = payload["to"]
    subject = payload["subject"]
    # send via your mailer module here
    return {"sent_to": to, "subject": subject}
```

## 2. Go dispatcher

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

## 3. Worker loop

Run the worker with the CLI task runner:

```bash
pygo run jobs_worker
```

The worker pulls jobs and calls the matching Python handler. Because Python already
runs in the UDS runtime, the handler executes in-process — no separate interpreter
to boot.

## Notes

- Keep job payloads small and serializable (MessagePack-friendly).
- Make handlers idempotent: a job may be retried.
- For Redis-backed queues at scale, the same `jobs.dispatch` call can target a
  broker instead of the in-process runtime.
