# 📋 To-Do List Full Stack Application

Aplikasi To-Do List lengkap dengan **Backend REST API** (Node.js + Express + SQLite) dan **Frontend Mobile/Web** (Flutter).

---

## 📁 Struktur Project

```
Rest Full Api/
├── be/                     # Backend - REST API
│   ├── index.js            # Server Express.js
│   ├── database.sqlite     # Database SQLite
│   ├── package.json        # Dependencies Node.js
│   └── README.md           # Dokumentasi Backend
│
├── fe/                     # Frontend - Flutter App
│   ├── lib/
│   │   ├── main.dart
│   │   ├── models/
│   │   ├── services/
│   │   └── screens/
│   ├── pubspec.yaml        # Dependencies Flutter
│   └── README.md           # Dokumentasi Frontend
│
├── .gitignore              # Git ignore untuk semua project
└── README.md               # Dokumentasi utama (file ini)
```

---

## 🚀 Cara Menjalankan

### Prerequisites

- **Node.js** v18+ ([Download](https://nodejs.org/))
- **Flutter** v3.10+ ([Download](https://flutter.dev/docs/get-started/install))

---

### 1️⃣ Jalankan Backend (Terminal 1)

```bash
cd be
npm install
npm start
```

✅ Server berjalan di `http://localhost:3000`

---

### 2️⃣ Jalankan Frontend (Terminal 2)

```bash
cd fe
flutter pub get
flutter run -d chrome      # Untuk Web
flutter run -d windows     # Untuk Windows
flutter run                # Untuk Android/iOS
```

---

## 🔗 Komunikasi Frontend ↔ Backend

```
┌─────────────────┐         HTTP Request         ┌─────────────────┐
│                 │  ──────────────────────────▶ │                 │
│  Flutter App    │         GET/POST/PUT/DELETE  │  Express API    │
│  (Frontend)     │ ◀──────────────────────────  │  (Backend)      │
│  Port: varies   │         JSON Response        │  Port: 3000     │
└─────────────────┘                              └─────────────────┘
                                                         │
                                                         ▼
                                                 ┌─────────────────┐
                                                 │    SQLite DB    │
                                                 │ database.sqlite │
                                                 └─────────────────┘
```

---

## 📡 API Endpoints

| Method | Endpoint | Deskripsi |
|--------|----------|-----------|
| `GET` | `/api/tasks` | Mendapatkan semua tasks |
| `GET` | `/api/tasks/:id` | Mendapatkan task by ID |
| `POST` | `/api/tasks` | Membuat task baru |
| `PUT` | `/api/tasks/:id` | Mengupdate task |
| `DELETE` | `/api/tasks/:id` | Menghapus task |

---

## ⚙️ Konfigurasi API URL (Frontend)

Edit file `fe/lib/services/api_service.dart`:

```dart
// Chrome/Web/Desktop:
static const String baseUrl = 'http://localhost:3000/api';

// Android Emulator:
static const String baseUrl = 'http://10.0.2.2:3000/api';

// Device Fisik (ganti dengan IP komputer):
static const String baseUrl = 'http://192.168.x.x:3000/api';
```

---

## 🛠️ Tech Stack

### Backend
- **Node.js** - JavaScript Runtime
- **Express.js** - Web Framework
- **sql.js** - SQLite Database
- **CORS** - Cross-Origin Resource Sharing

### Frontend
- **Flutter** - Cross-platform Framework
- **Dart** - Programming Language
- **HTTP** - REST API Communication
- **Google Fonts** - Typography

---

## ✨ Fitur Aplikasi

- ✅ **Create** - Tambah task baru
- ✅ **Read** - Lihat semua tasks
- ✅ **Update** - Edit task & toggle status
- ✅ **Delete** - Hapus task (swipe atau menu)
- ✅ **Progress Bar** - Tracking penyelesaian
- ✅ **Pull to Refresh** - Refresh data
- ✅ **Persistent Storage** - Data tersimpan di SQLite

---

## 📝 Contoh Request Body

### Create Task

```json
{
  "title": "Belajar Flutter",
  "description": "Membuat aplikasi To-Do List"
}
```

### Update Task

```json
{
  "title": "Judul Baru",
  "description": "Deskripsi Baru",
  "completed": true
}
```

---

## 👨‍💻 Author

**Riski Putra Alamzah**
- 🌐 Portfolio: [riskiputraalamzah.my.id](https://riskiputraalamzah.my.id)

---

## 📄 License

MIT License
