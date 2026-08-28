---
title: Tutorial 1 — Almacenamiento de archivos
description: Construye un flujo de subida de archivos en PyGo usando un módulo de dominio Python y una ruta HTTP de Go.
---

# Tutorial 1 — Almacenamiento de archivos

Este tutorial construye un pequeño flujo de subida de archivos usando la arquitectura real de PyGo:
un **módulo de dominio Python** maneja la escritura del archivo, y la **capa web Go** sirve
la ruta HTTP.

## Qué vas a construir

- Una ruta HTTP `POST /upload` (Go) que recibe un archivo.
- Una función Python que guarda el archivo en `./uploads` y devuelve una URL pública.
- Una ruta `GET /files/:id` que lo sirve de vuelta.

## 1. Módulo de dominio Python

```python
# app/modules/storage/app/storage.py
import os
import uuid

UPLOAD_DIR = os.path.join(os.getcwd(), "uploads")
os.makedirs(UPLOAD_DIR, exist_ok=True)

def save_file(filename: str, data: bytes) -> dict:
    fid = uuid.uuid4().hex
    path = os.path.join(UPLOAD_DIR, fid)
    with open(path, "wb") as f:
        f.write(data)
    return {"id": fid, "url": f"/files/{fid}", "name": filename}
```

## 2. Ruta HTTP Go

```go
// app/modules/storage/web/handler.go (conceptual)
func Upload(w http.ResponseWriter, r *http.Request) {
    file, header, err := r.FormFile("file")
    if err != nil { http.Error(w, err.Error(), 400); return }
    defer file.Close()
    data, _ := io.ReadAll(file)
    result := pygo.Call("storage.save_file", header.Filename, data)
    json.NewEncoder(w).Encode(result)
}
```

## 3. Servirlo de vuelta

```go
http.HandleFunc("/files/", func(w http.ResponseWriter, r *http.Request) {
    id := strings.TrimPrefix(r.URL.Path, "/files/")
    http.ServeFile(w, r, filepath.Join("uploads", id))
})
```

## Cómo encaja todo

El navegador llega a Go (HTTP rápido). Go llama al módulo Python sobre el UDS con
MessagePack y obtiene un resultado tipado de vuelta. Python es dueño de la lógica de archivos; Go es dueño de la
transmisión. Ejecútalo todo con `pygo dev`.

## Siguientes pasos

- Añade validación de tamaño/tipo en `save_file`.
- Mueve `UPLOAD_DIR` a `pygo.toml` bajo `[server]` o una configuración de almacenamiento.
