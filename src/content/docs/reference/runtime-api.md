---
title: Runtime API
description: PyGo runtime API reference.
---

# Runtime API

The PyGo runtime provides the core types and functions available in `.pgo` files.

## Core Imports

```python
from pygo import App, model, route, Optional, Array, Map
```

## App

The main application class.

### Methods

#### `app.run(port, host)`

Start the HTTP server.

```python
if __name__ == "__main__":
    app.run(port=8080)
```

#### `app.on_error(handler)`

Register a global error handler.

```python
@app.on_error
def handle_error(error: Exception, scope: dict) -> dict:
    return {"error": str(error), "status": 500}
```

#### `app.middleware(handler)`

Add a middleware to the request pipeline.

```python
@app.middleware
async def auth_middleware(request, next):
    token = request.headers.get("Authorization")
    if not validate_token(token):
        return {"error": "Unauthorized", "status": 401}
    return await next(request)
```

## Route Decorator

Define HTTP routes.

```python
@route("/")
def index():
    return {"message": "Hello, World!"}

@route("/users/{id}")
def get_user(id: str):
    user = User.get(id=id)
    return user.to_dict()
```

### Route Parameters

```python
@route("/users/{user_id:int}")
def get_user(user_id: int):
    return User.get(id=user_id)

@route("/posts/{slug:str}")
def get_post(slug: str):
    return Post.get(slug=slug)
```

### HTTP Methods

```python
@route("/users", methods=["GET"])
def list_users():
    return User.all()

@route("/users", methods=["POST"])
def create_user(data: dict):
    return User.create(**data)
```

## Model Decorator

Define data models with automatic database mapping.

```python
from pygo import model, field
from uuid import UUID
from datetime import DateTime

@model
class User:
    id: UUID(auto=True)
    name: str
    email: str
    created_at: DateTime(auto_now_add=True)
```

### Field Types

#### Basic Types

| Python Type | Go Type   | DB Type      |
|------------|-----------|--------------|
| `str`      | `string`  | `TEXT`       |
| `int`      | `int`     | `INTEGER`    |
| `float`    | `float64` | `REAL`       |
| `bool`     | `bool`    | `BOOLEAN`    |
| `UUID`     | `uuid.UUID` | `UUID`     |
| `Email`    | `string`  | `TEXT`       |
| `DateTime` | `time.Time` | `TIMESTAMP`|

#### Generic Types

| PyGo Type       | Python Equivalent | Go Equivalent  |
|-----------------|-------------------|----------------|
| `Array[T]`      | `list[T]`         | `[]T`          |
| `Map[K, V]`     | `dict[K, V]`      | `map[K]V`      |
| `Optional[T]`   | `T \| None`       | `*T`           |

### Model Methods

#### `Model.get(**kwargs)`

Retrieve a single record by matching field values.

```python
user = User.get(id="12345678-1234-5678-1234-567812345678")
```

#### `Model.all(select_related=None)`

Retrieve all records.

```python
users = User.all()
users_with_posts = User.all(select_related=['posts'])
```

#### `Model.filter(**kwargs)`

Filter records by field values.

```python
active_users = User.filter(is_active=True)
admin_users = User.filter(role="admin", is_active=True)
```

#### `Model.create(**kwargs)`

Create a new record.

```python
user = User.create(name="Alice", email="alice@example.com")
```

#### `Model.update(**kwargs)`

Update records matching filter criteria.

```python
User.filter(role="user").update(is_premium=True)
```

#### `Model.delete(**kwargs)`

Delete records matching filter criteria.

```python
User.filter(is_active=False).delete()
```

#### `Model.count()`

Count matching records.

```python
count = User.filter(is_active=True).count()
```

## Response Helpers

### `render(template, **context)`

Render an HTML template.

```python
@route("/")
def index():
    return render("index", title="Home", users=User.all())
```

### `json(data)`

Return a JSON response.

```python
@route("/api/users")
def api_users():
    return json([u.to_dict() for u in User.all()])
```

### `redirect(url, status=302)`

Return a redirect response.

```python
@route("/old-page")
def old_page():
    return redirect("/new-page", status=301)
```
