# 📱 To-Do List Flutter App

Aplikasi Flutter To-Do List yang terhubung dengan REST API backend.

## 🚀 Cara Menjalankan

### 1. Pastikan Backend Sudah Berjalan

```bash
cd ../be
npm start
```

Server harus berjalan di `http://localhost:3000`

### 2. Install Dependencies

```bash
cd fe
flutter pub get
```

### 3. Jalankan Aplikasi

```bash
flutter run
```

---

## 📱 Platform yang Didukung

- ✅ Android
- ✅ iOS
- ✅ Web
- ✅ Windows
- ✅ macOS
- ✅ Linux

---

## ⚙️ Konfigurasi API URL

Edit file `lib/services/api_service.dart` untuk menyesuaikan URL backend:

```dart
// Untuk Android Emulator:
static const String baseUrl = 'http://10.0.2.2:3000/api';

// Untuk iOS Simulator / Desktop / Web:
static const String baseUrl = 'http://localhost:3000/api';

// Untuk device fisik (ganti dengan IP komputer):
static const String baseUrl = 'http://192.168.x.x:3000/api';
```

---

## ✨ Fitur Aplikasi

| Fitur | Deskripsi |
|-------|-----------|
| 📋 **Lihat Tasks** | Menampilkan semua tasks dari backend |
| ➕ **Tambah Task** | Membuat task baru dengan title dan description |
| ✏️ **Edit Task** | Mengubah judul dan deskripsi task |
| 🗑️ **Hapus Task** | Swipe atau tap menu untuk hapus |
| ✅ **Toggle Complete** | Tap checkbox untuk tandai selesai |
| 🔄 **Pull to Refresh** | Tarik ke bawah untuk refresh data |
| 📊 **Progress Bar** | Menampilkan progress penyelesaian tasks |

---

## 📁 Struktur Folder

```
fe/
├── lib/
│   ├── main.dart              # Entry point aplikasi
│   ├── models/
│   │   └── task.dart          # Model Task
│   ├── services/
│   │   └── api_service.dart   # HTTP API calls
│   └── screens/
│       └── home_screen.dart   # UI utama
├── android/                   # Android configs
├── ios/                       # iOS configs
├── web/                       # Web configs
└── pubspec.yaml              # Dependencies
```

---

## 🎨 UI/UX Features

- 🌈 **Gradient Header** - Header dengan gradien ungu-tosca yang modern
- 📊 **Progress Card** - Menampilkan progress tasks yang selesai
- 🎯 **Task Cards** - Cards dengan shadow dan animasi smooth
- ✅ **Animated Checkbox** - Animasi saat toggle completion
- 👆 **Swipe to Delete** - Geser card untuk hapus
- 💬 **SnackBar Notifications** - Feedback untuk setiap aksi
- 🔄 **Pull to Refresh** - Refresh dengan gesture

---

## 🛠️ Tech Stack

- **Flutter** - Cross-platform framework
- **Dart** - Programming language
- **HTTP** - REST API communication
- **Google Fonts** - Typography (Poppins)

---

## 📝 Catatan Penting

1. **Android Emulator**: Gunakan `10.0.2.2` sebagai pengganti `localhost`
2. **Device Fisik**: Gunakan IP address komputer yang menjalankan backend
3. **Pastikan** backend sudah berjalan sebelum menjalankan Flutter app

---

## 👨‍💻 Author

Web & Text Mining - Semester 7
