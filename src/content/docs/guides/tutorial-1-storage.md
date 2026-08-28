---
title: Tutorial 1 — File Storage
description: Build a file upload flow in PyGo using a Python domain module and a Go HTTP route.
---

# Tutorial 1 — File Storage

This tutorial builds a small file-upload flow using PyGo's real architecture:
a **Python domain module** handles the file write, and the **Go web layer** serves
the HTTP route.

## What you'll build

- An HTTP `POST /upload` route (Go) that receives a file.
- A Python function that saves the file to `./uploads` and returns a public URL.
- A `GET /files/:id` route that serves it back.

## 1. Python domain module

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

## 2. Go HTTP route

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

## 3. Serve it back

```go
http.HandleFunc("/files/", func(w http.ResponseWriter, r *http.Request) {
    id := strings.TrimPrefix(r.URL.Path, "/files/")
    http.ServeFile(w, r, filepath.Join("uploads", id))
})
```

## How it fits together

The browser hits Go (fast HTTP). Go calls the Python module over the UDS with
MessagePack and gets a typed result back. Python owns the file logic; Go owns the
wire. Run it all with `pygo dev`.

## Next steps

- Add size/type validation in `save_file`.
- Move `UPLOAD_DIR` to `pygo.toml` under `[server]` or a storage config.
