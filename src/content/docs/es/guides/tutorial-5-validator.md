---
title: Tutorial 5 — Validación de inputs
description: Valida la entrada del usuario usando el paquete validador nativo de PyGo (reglas basadas en structs).
---

# Tutorial 5: Validación de Inputs

Este tutorial demuestra el **paquete `validator` nativo de PyGo** — validación basada en structs con reglas integradas y personalizadas.

## 🎯 Qué aprenderás

- Definir reglas de validación usando etiquetas de struct
- Usar validadores integrados (required, email, uuid, min, max)
- Crear reglas de validación personalizadas
- Integrar la validación en formularios HTMX

## 📝 Paso 1: Definir el modelo validable

```pgo
from validator import ValidateStruct

model UserSignup:
  email: Email        # Validación de email integrada
  name: String        # Tipo string integrado
  password: String    # Validado vía reglas debajo
  age: Integer?       # Opcional, validado si está presente
  country: String     # Requerido

# Añade reglas de validación en línea
def validate(self) -> List[String]:
  errors = []

  # Email ya es tipo Email (validación integrada)
  if not self.email:
    errors.append("Email is required")

  # Reglas de contraseña
  if len(self.password) < 8:
    errors.append("Password must be at least 8 characters")

  if len(self.password) > 128:
    errors.append("Password too long")

  # Validación de edad (campo opcional)
  if self.age is not None:
    if self.age < 13:
      errors.append("Must be at least 13 years old")
    if self.age > 120:
      errors.append("Invalid age")

  # El país debe ser un código de 2 letras
  if len(self.country) != 2:
    errors.append("Country must be 2-letter country code")

  return errors
```

## 📝 Paso 2: Usar en el handler con HTMX

```pgo
handler signup:
  signup(user_data: Dict) -> String:
    # Parsea en el modelo
    user = UserSignup(
      email=user_data["email"],
      name=user_data["name"],
      password=user_data["password"],
      age=int(user_data.get("age", 0)) or None,
      country=user_data["country"],
    )

    # Valida
    errors = user.validate()

    if errors:
      # HTMX intercambia este fragmento dentro del formulario
      return """
      <div class="alert alert-error">
        <ul>
        {% for error in errors %}
          <li>{{ error }}</li>
        {% endfor %}
        </ul>
      </div>
      """

    # Éxito — crea el usuario
    user.save()
    return redirect("/welcome")
```

## 📝 Paso 3: Formulario HTML con visualización de errores

```html
<form
  hx-post="/signup"
  hx-swap="outerHTML"
  hx-on::afterRequest="if(htmx.channeled) htmx.trigger(this, 'reset')"
>
  <div>
    <label>Email</label>
    <input type="email" name="email" required />
  </div>

  <div>
    <label>Name</label>
    <input type="text" name="name" required />
  </div>

  <div>
    <label>Password</label>
    <input type="password" name="password" required minlength="8" />
  </div>

  <div>
    <label>Age (optional)</label>
    <input type="number" name="age" min="13" max="120" />
  </div>

  <div>
    <label>Country (2-letter code)</label>
    <input type="text" name="country" maxlength="2" required />
  </div>

  <button type="submit">Sign Up</button>
</form>

<!-- Los errores son inyectados aquí por la respuesta HTMX -->
<div id="form-errors"></div>
```

## 📋 Reglas de validación integradas

| Tipo | Validación | Descripción |
|------|-----------|-------------|
| `Email` | formato | Validación de email RFC 5322 |
| `UUID` | formato | Formato UUID v4 |
| `String` | longitud | Límites min/max |
| `Integer` | rango | Límites min/max |
| `Boolean` | tipo | true/false |
| `DateTime?` | nullable | DateTime opcional |

## 🔧 Reglas de validación personalizadas

```pgo
from validator import AddRule

# Registra una regla personalizada
AddRule("strong_password", lambda p: len(p) >= 8 and any(c.isupper() for c in p) and any(c.isdigit() for c in p))

model UserSignup:
  password: String
  # el validador comprueba la contraseña contra la regla "strong_password" automáticamente
```

## 🧪 Probar la validación

```pgo
# Prueba la validación en contexto Python
def test_user_validation():
  user = UserSignup(
    email="invalid-email",
    password="weak",
    country="USA",
  )
  
  errors = user.validate()
  assert len(errors) == 3  # email inválido, contraseña débil, país inválido
```

## 🚀 Siguientes pasos

- [Tutorial 6: Email con Mailer](/tutorial-6-mailer)
- [Referencia de la API del Validador](/reference/runtime-api#validator)
- [pygo-i18n](/modules/i18n) — para mensajes de validación localizados
