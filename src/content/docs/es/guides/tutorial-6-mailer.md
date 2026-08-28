---
title: Tutorial 6 — Mailer
description: Envía correo desde PyGo usando un módulo de dominio Python invocado sobre el UDS desde Go.
---

# Tutorial 6 — Mailer

Este tutorial envía correo desde PyGo: un **módulo de dominio Python** es dueño de la lógica SMTP
y la **capa web Go** la dispara desde una ruta HTTP.

## Qué vas a construir

- Un módulo Python `mailer` con una función `send`.
- Una ruta `POST /welcome` (Go) que la llama.
- Plantillas HTML opcionales en Python.

## 1. Módulo mailer Python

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

## 2. Ruta Go

```go
func Welcome(w http.ResponseWriter, r *http.Request) {
    var body struct{ To string }
    json.NewDecoder(r.Body).Decode(&body)
    res := pygo.Call("mailer.send", body.To, "Welcome!", "<h1>Welcome</h1>")
    json.NewEncoder(w).Encode(res)
}
```

## 3. Plantilla HTML (opcional)

Mantén las plantillas como cadenas o archivos Python y renderízalas en la capa de dominio:

```python
def render_welcome(name: str) -> str:
    return f"<h1>Welcome, {name}!</h1>"
```

## Notas

- Lee las credenciales SMTP de variables de entorno, nunca las codifiques de forma fija.
- Para envíos masivos, despacha un trabajo `send_email` (ver Tutorial 3) en lugar de bloquear
  la petición HTTP.
