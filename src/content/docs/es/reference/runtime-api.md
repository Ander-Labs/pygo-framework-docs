---
title: API del Runtime
description: Paquetes nativos incluidos en el núcleo del PyGo Framework.
---

# API del Runtime de PyGo — Paquetes nativos

El PyGo Framework incluye varios **paquetes nativos** escritos en Go con APIs compatibles con Python. Estos paquetes vienen integrados con el framework — no se requieren dependencias externas.

## 📦 Lista de paquetes

| Paquete | Categoría | Descripción |
|---------|----------|-------------|
| [`core`](#core) | Núcleo | AutoID, Enum, Array[T], Map[K]V, Optional, UUID, Email, DateTime |
| [`http`](#http) | Núcleo | Servidor, enrutado, middleware, plantillas |
| [`storage`](#storage) | Infraestructura | Subida de archivos, almacenamiento local + compatible con S3 |
| [`cache`](#cache) | Infraestructura | Caché en memoria + Redis con TTL |
| [`queue`](#queue) | Infraestructura | Trabajos en segundo plano, backend en memoria + Redis |
| [`logger`](#logger) | Infraestructura | Registro estructurado JSON/texto, 5 niveles |
| [`validator`](#validator) | Funcionalidad | Validación de input, reglas de struct |
| [`mailer`](#mailer) | Funcionalidad | Email SMTP, plantillas, envío masivo |
| [`backup`](#backup) | Infraestructura | Exportación de BD, archivo de archivos, prune |
| [`multitenancy`](#multitenancy) | Funcionalidad | Aislamiento de tenant, middleware de detección |
| [`auth`](#auth) | Funcionalidad | Sesiones, JWT, OAuth, RBAC |

---

## Núcleo

### `model`

Clase base para todos los modelos de datos.

```pgo
model User:
  id: UUID
  email: Email
  name: String
  created: DateTime
```

### `AutoID`

Campo entero de autoincremento.

```pgo
model Post:
  id: AutoID
  title: String
```

### `Enum`

Tipo enumerado de cadena.

```pgo
enum Status:
  draft
  published
  archived

model Article:
  status: Status
```

### `Array[T]`

Arreglo de cualquier tipo.

```pgo
model User:
  tags: Array[String]
  roles: Array[Enum]
```

### `Map[K]V`

Tipo mapa.

```pgo
model Config:
  settings: Map[String]String
```

### `Optional[T]`

Tipo nulable/opcional.

```pgo
model User:
  name: String
  phone: String?  # Opcional
```

---

## HTTP

### `Server`

Servidor HTTP construido sobre `net/http` de Go.

```pgo
server = http.Server(
  host="0.0.0.0",
  port=8080,
)
```

### `route`

Define rutas HTTP.

```pgo
handler hello:
  hello(name: String) -> String:
    return f"Hello, {name}!"

route GET /hello/:name -> hello
```

### `Middleware`

Middleware HTTP.

```pgo
from http import Middleware

log_mw = Middleware(next => {
  log.info("Request", {"path": request.path})
  next()
})

server.use(log_mw)
```

---

## Storage

### `LocalStore`

Almacenamiento en el sistema de archivos local.

```pgo
from storage import LocalStore

store = LocalStore(
  basePath="./uploads",
  baseURL="/files",
)

# En el handler
result = store.save(file)
return {"id": result["id"], "url": result["url"]}
```

### `S3Store`

Almacenamiento compatible con S3 (requiere configuración).

```pgo
from storage import S3Store

store = S3Store(
  bucket="my-bucket",
  region="us-east-1",
  access_key=os.environ["AWS_ACCESS_KEY"],
  secret_key=os.environ["AWS_SECRET_KEY"],
)
```

---

## Cache

### `NewMemoryCache`

Caché en memoria (auto-evicción por TTL).

```pgo
from cache import NewMemoryCache

cache = NewMemoryCache()

cache.set("key", "value", ttl=3600)  # 1 hora
val = cache.get("key")
```

### `NewRedisCache`

Caché respaldada por Redis.

```pgo
from cache import NewRedisCache

cache = NewRedisCache("redis://localhost:6379")
```

---

## Queue

### `NewQueue`

Cola de trabajos con autoselección de backend.

```pgo
from queue import NewQueue

jobs = NewQueue()

# Despacha un trabajo
jobs.dispatch("send_email", {"to": "user@example.com", "subject": "Hello"})
```

### Job Handlers (Python)

```python
from queue import job_handler

@job_handler("send_email")
def send_email(payload):
    # Esto se ejecuta en Python
    from mailer import Send
    Send(to=[payload["to"]], subject=payload["subject"], html=payload["html"])
```

---

## Logger

### `Default`

Instancia de logger por defecto.

```pgo
from logger import Default

log = Default(
  format="json",
  level="info",
  service="myapp",
)

log.info("User logged in", {"user_id": user.id})
log.error("Database error", {"error": str(e)})
log.debug("Debug info", {"data": variable})
```

### Niveles

| Nivel | Uso |
|-------|-------|
| `debug` | Información detallada de depuración |
| `info` | Eventos de negocio clave |
| `warn` | Errores esperados (404, límite de tasa) |
| `error` | Errores inesperados |
| `fatal` | Errores críticos (detiene la app) |

---

## Validator

### `ValidateStruct`

Valida los campos del struct.

```pgo
from validator import ValidateStruct

errors = ValidateStruct(model_instance)
if errors:
  log.error("Validation failed", {"errors": errors})
```

### `AddRule`

Registra reglas de validación personalizadas.

```pgo
from validator import AddRule

AddRule("strong_password", lambda p: len(p) >= 8)
```

---

## Mailer

### `Send`

Envía un único email.

```pgo
from mailer import Send

Send(
  to=["user@example.com"],
  subject="Welcome!",
  html="<h1>Welcome</h1>",
  text="Welcome!",
)
```

### `SendBulk`

Envía múltiples emails.

```pgo
from mailer import SendBulk

SendBulk(messages=[...])
```

### `WithTemplate`

Carga una plantilla de email HTML.

```pgo
from mailer import WithTemplate

tmpl = WithTemplate("emails/welcome.html")
html = tmpl.render({"name": user.name})
```

---

## Backup

### `Manager`

Gestor de respaldo para base de datos y archivos.

```pgo
from backup import Manager

backup = Manager()
backup.BackupDatabase("daily-backup")
backup.BackupFiles("./uploads", "uploads-backup")
backup.Prune(max_backups=7)
```

---

## Multi-Tenancy

### `Store`

Registro y proveedor de tenants.

```pgo
from multitenancy import Store

tenants = Store()
tenants.Register({"id": "acme", "name": "Acme Corp", "plan": "pro"})
```

### `Middleware`

Middleware de detección de tenant.

```pgo
from multitenancy import Middleware

server.use(Middleware(tenants))
```

---

## Auth

### `Manager`

Gestor de autenticación.

```pgo
from auth import Manager

auth = Manager(jwt_secret="secret", jwt_duration=24*time.hour)
```

### `generate_token`

Crea un token JWT.

```pgo
token = auth.generate_token({"uid": user.id, "role": user.role})
```

### `require_auth`

Middleware que requiere autenticación.

```pgo
route GET /dashboard -> auth.require_auth -> dashboard
```

### `require_role`

Middleware que requiere un rol específico.

```pgo
route GET /admin -> auth.require_role("admin") -> admin_panel
```
