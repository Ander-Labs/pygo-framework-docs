---
title: Tutorial 6 — Mailer
description: Send email from PyGo using a Python domain module invoked over the UDS from Go.
---

# Tutorial 6 — Mailer

This tutorial sends email from PyGo: a **Python domain module** owns the SMTP logic
and the **Go web layer** triggers it from an HTTP route.

## What you'll build

- A Python `mailer` module with a `send` function.
- A `POST /welcome` route (Go) that calls it.
- Optional HTML templating in Python.

## 1. Python mailer module

```python
# app/modules/mailer/app/mailer.py
import smtplib
from email.message import EmailMessage

SMTP_HOST = "localhost"
SMTP_PORT = 25

def send(to: str, subject: str, html: str, text: str = "") -> dict:
    msg = EmailMessage()
    msg["Subject"] = subject
    msg["To"] = to
    msg.set_content(text or " ")
    msg.add_alternative(html, subtype="html")
    with smtplib.SMTP(SMTP_HOST, SMTP_PORT) as s:
        s.send_message(msg)
    return {"sent_to": to, "subject": subject}
```

## 2. Go route

```go
func Welcome(w http.ResponseWriter, r *http.Request) {
    var body struct{ To string }
    json.NewDecoder(r.Body).Decode(&body)
    res := pygo.Call("mailer.send", body.To, "Welcome!", "<h1>Welcome</h1>")
    json.NewEncoder(w).Encode(res)
}
```

## 3. HTML template (optional)

Keep templates as Python strings or files and render in the domain layer:

```python
def render_welcome(name: str) -> str:
    return f"<h1>Welcome, {name}!</h1>"
```

## Notes

- Read SMTP credentials from environment variables, never hardcode them.
- For bulk sends, dispatch a `send_email` job (see Tutorial 3) instead of blocking
  the HTTP request.
