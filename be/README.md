# 📋 To-Do List REST API

REST API sederhana untuk manajemen To-Do List menggunakan **Node.js**, **Express**, dan **SQLite**.

## 🚀 Cara Menjalankan

### 1. Install Dependencies

```bash
cd be
npm install
```

### 2. Jalankan Server

```bash
npm start
```

Server akan berjalan di `http://localhost:3000`

---

## 📌 API Endpoints

### Base URL

```
http://localhost:3000
```

---

### 1. GET - Mendapatkan Semua Tasks

**Endpoint:** `GET /api/tasks`

**Response:**

```json
{
  "success": true,
  "message": "Berhasil mengambil semua tasks",
  "data": [
    {
      "id": 1,
      "title": "Belajar Node.js",
      "description": "Membuat REST API",
      "completed": false,
      "createdAt": "2025-12-19T03:57:21.614Z",
      "updatedAt": "2025-12-19T03:57:21.614Z"
    }
  ]
}
```

---

### 2. GET - Mendapatkan Task by ID

**Endpoint:** `GET /api/tasks/:id`

**Contoh:** `GET /api/tasks/1`

**Response (Success):**

```json
{
  "success": true,
  "message": "Berhasil mengambil task",
  "data": {
    "id": 1,
    "title": "Belajar Node.js",
    "description": "Membuat REST API",
    "completed": false,
    "createdAt": "2025-12-19T03:57:21.614Z",
    "updatedAt": "2025-12-19T03:57:21.614Z"
  }
}
```

**Response (Not Found):**

```json
{
  "success": false,
  "message": "Task tidak ditemukan",
  "data": null
}
```

---

### 3. POST - Membuat Task Baru

**Endpoint:** `POST /api/tasks`

**Headers:**

```
Content-Type: application/json
```

**Body:**

```json
{
  "title": "Judul Task",
  "description": "Deskripsi task (opsional)"
}
```

**Response:**

```json
{
  "success": true,
  "message": "Task berhasil dibuat",
  "data": {
    "id": 1,
    "title": "Judul Task",
    "description": "Deskripsi task",
    "completed": false,
    "createdAt": "2025-12-19T03:57:21.614Z",
    "updatedAt": "2025-12-19T03:57:21.614Z"
  }
}
```

---

### 4. PUT - Mengupdate Task

**Endpoint:** `PUT /api/tasks/:id`

**Contoh:** `PUT /api/tasks/1`

**Headers:**

```
Content-Type: application/json
```

**Body (semua field opsional):**

```json
{
  "title": "Judul Baru",
  "description": "Deskripsi Baru",
  "completed": true
}
```

**Response:**

```json
{
  "success": true,
  "message": "Task berhasil diupdate",
  "data": {
    "id": 1,
    "title": "Judul Baru",
    "description": "Deskripsi Baru",
    "completed": true,
    "createdAt": "2025-12-19T03:57:21.614Z",
    "updatedAt": "2025-12-19T04:00:00.000Z"
  }
}
```

---

### 5. DELETE - Menghapus Task

**Endpoint:** `DELETE /api/tasks/:id`

**Contoh:** `DELETE /api/tasks/1`

**Response:**

```json
{
  "success": true,
  "message": "Task berhasil dihapus",
  "data": {
    "id": 1,
    "title": "Judul Task",
    "description": "Deskripsi task",
    "completed": false,
    "createdAt": "2025-12-19T03:57:21.614Z",
    "updatedAt": "2025-12-19T03:57:21.614Z"
  }
}
```

---

## 🧪 Contoh Testing dengan cURL

### Create Task

```bash
curl -X POST http://localhost:3000/api/tasks \
  -H "Content-Type: application/json" \
  -d '{"title": "Belajar Node.js", "description": "Membuat REST API"}'
```

### Get All Tasks

```bash
curl http://localhost:3000/api/tasks
```

### Get Task by ID

```bash
curl http://localhost:3000/api/tasks/1
```

### Update Task

```bash
curl -X PUT http://localhost:3000/api/tasks/1 \
  -H "Content-Type: application/json" \
  -d '{"completed": true}'
```

### Delete Task

```bash
curl -X DELETE http://localhost:3000/api/tasks/1
```

---

## 🧪 Testing dengan PowerShell (Windows)

### Create Task

```powershell
Invoke-RestMethod -Uri "http://localhost:3000/api/tasks" -Method Post -ContentType "application/json" -Body '{"title": "Belajar Node.js", "description": "Membuat REST API"}'
```

### Get All Tasks

```powershell
Invoke-RestMethod -Uri "http://localhost:3000/api/tasks" -Method Get
```

### Update Task

```powershell
Invoke-RestMethod -Uri "http://localhost:3000/api/tasks/1" -Method Put -ContentType "application/json" -Body '{"completed": true}'
```

### Delete Task

```powershell
Invoke-RestMethod -Uri "http://localhost:3000/api/tasks/1" -Method Delete
```

---

## 🧪 Testing dengan Postman

### Setup Awal

1. Buka **Postman**
2. Pastikan server sudah berjalan (`npm start`)
3. Base URL: `http://localhost:3000`

---

### 1️⃣ CREATE - Membuat Task Baru

| Setting | Value |
|---------|-------|
| **Method** | `POST` |
| **URL** | `http://localhost:3000/api/tasks` |
| **Headers** | `Content-Type: application/json` |

**Body (raw → JSON):**

```json
{
  "title": "Belajar Node.js",
  "description": "Membuat REST API dengan Express"
}
```

> 💡 **Note:** Field `description` bersifat opsional

---

### 2️⃣ READ - Mendapatkan Semua Tasks

| Setting | Value |
|---------|-------|
| **Method** | `GET` |
| **URL** | `http://localhost:3000/api/tasks` |

> Tidak perlu Body

---

### 3️⃣ READ - Mendapatkan Task by ID

| Setting | Value |
|---------|-------|
| **Method** | `GET` |
| **URL** | `http://localhost:3000/api/tasks/1` |

> Ganti `1` dengan ID task yang diinginkan

---

### 4️⃣ UPDATE - Mengupdate Task

| Setting | Value |
|---------|-------|
| **Method** | `PUT` |
| **URL** | `http://localhost:3000/api/tasks/1` |
| **Headers** | `Content-Type: application/json` |

**Body (raw → JSON) - Update semua field:**

```json
{
  "title": "Judul Baru",
  "description": "Deskripsi Baru",
  "completed": true
}
```

**Body - Hanya update status completed:**

```json
{
  "completed": true
}
```

**Body - Hanya update title:**

```json
{
  "title": "Judul yang Diubah"
}
```

> 💡 **Note:** Semua field bersifat opsional, kirim hanya field yang ingin diupdate

---

### 5️⃣ DELETE - Menghapus Task

| Setting | Value |
|---------|-------|
| **Method** | `DELETE` |
| **URL** | `http://localhost:3000/api/tasks/1` |

> Ganti `1` dengan ID task yang ingin dihapus. Tidak perlu Body.

---

### 📋 Ringkasan Data JSON

| Endpoint | Method | Body Required | Fields |
|----------|--------|---------------|--------|
| `/api/tasks` | GET | ❌ | - |
| `/api/tasks/:id` | GET | ❌ | - |
| `/api/tasks` | POST | ✅ | `title` (wajib), `description` (opsional) |
| `/api/tasks/:id` | PUT | ✅ | `title`, `description`, `completed` (semua opsional) |
| `/api/tasks/:id` | DELETE | ❌ | - |

### 📦 Struktur Response

Semua response menggunakan format yang sama:

```json
{
  "success": true/false,
  "message": "Pesan status",
  "data": { ... } atau null
}
```

---

## 📁 Struktur Folder

```
be/
├── index.js           # File utama REST API
├── database.sqlite    # Database SQLite
├── package.json       # Dependencies
├── package-lock.json  # Lock file
└── README.md          # Dokumentasi
```

---

## 🛠️ Tech Stack

- **Node.js** - Runtime JavaScript
- **Express.js** - Web framework
- **sql.js** - SQLite untuk JavaScript
- **CORS** - Cross-Origin Resource Sharing

---

## 📝 Catatan

- Data tersimpan secara permanen di file `database.sqlite`
- Server default berjalan di port `3000`
- Gunakan environment variable `PORT` untuk mengubah port

```bash
PORT=5000 npm start
```

---

## 👨‍💻 Author

Web & Text Mining - Semester 7
