# 📝 VeBoard (ToDoAps)

**VeBoard** adalah aplikasi web pencatatan catatan & to-do list *full-stack* modern yang dibangun dengan arsitektur MERN (MongoDB, Express, React, Node.js) ditambah Redis untuk *caching/rate limiting*. Aplikasi ini dilengkapi dengan sistem autentikasi pengguna berbasis JWT, manajemen catatan (CRUD), proteksi route, pembatasan request (Rate Limiter), dan antarmuka interaktif dengan dukungan *theme toggle*.

---

## 🚀 Fitur Utama

- 🔐 **Autentikasi & Otorisasi Pengguna**:
  - Registrasi akun baru dan login dengan validasi data & enkripsi password (`bcryptjs`).
  - Autentikasi aman menggunakan JSON Web Token (JWT).
  - Protected route di sisi frontend maupun backend (`authMiddleware`).
  - Halaman profil untuk melihat info akun dan memperbarui *username*.

- 📋 **Manajemen Catatan (CRUD)**:
  - **Create**: Membuat catatan baru dengan judul dan konten.
  - **Read**: Menampilkan semua catatan milik pengguna (diurutkan dari yang terbaru).
  - **Update**: Mengedit judul dan isi catatan yang sudah ada.
  - **Delete**: Menghapus catatan dengan dialog konfirmasi.
  - Isolasi data: Setiap pengguna hanya dapat mengakses dan mengelola catatan miliknya sendiri.

- 🛡️ **Keamanan & Rate Limiting**:
  - Rate Limiter berbasis **Redis** per IP address untuk mencegah spam request dan brute-force.
  - Tampilan khusus (UI Alert) saat pengguna terkena batas *rate limit* (HTTP 429).
  - Interceptor Axios di frontend untuk penanganan token otomatis dan redirect saat sesi habis (HTTP 401).

- 🎨 **Tampilan Modern & Responsif**:
  - UI dibangun menggunakan **Tailwind CSS** dan **DaisyUI**.
  - Fitur ganti tema (*Theme Switcher*: Valentine & Business/Dark mode).
  - Notifikasi interaktif berbasis toast (`react-hot-toast`).
  - Halaman kustom *Landing Page*, *About*, dan *404 Not Found* dengan animasi halus.

---

## 🛠️ Tech Stack

### **Backend**
- **Runtime & Framework**: Node.js & Express.js (ES Modules)
- **Database**: MongoDB dengan Mongoose ODM
- **In-Memory Cache & Limiter**: Redis
- **Security**: JSON Web Token (`jsonwebtoken`), Password Hashing (`bcryptjs`), CORS
- **Dev Tools**: Nodemon, Dotenv

### **Frontend**
- **Library & Bundler**: React 19, Vite
- **Routing**: React Router v7 (`react-router-dom`)
- **Styling**: Tailwind CSS & DaisyUI
- **Icons**: Lucide React
- **HTTP Client**: Axios (dengan Interceptors)
- **Feedback / Alerts**: React Hot Toast

### **DevOps / Database Environment**
- **Docker & Docker Compose**: Menjalankan MongoDB dan Redis secara terisolasi.

---

## 📁 Struktur Direktori

```text
ToDoAps/
├── backend/
│   ├── src/
│   │   ├── config/          # Konfigurasi database (MongoDB & Redis)
│   │   ├── controllers/     # Logika bisnis (Notes & User Auth)
│   │   ├── dll/             # Utility (Token Generator, Banner CLI)
│   │   ├── middleware/      # Middleware (Auth Protect, Logger, Rate Limiter)
│   │   ├── models/          # Schema Mongoose (Note & User)
│   │   ├── routes/          # Definisi endpoint API (Notes & Auth)
│   │   └── app.js           # Entry point backend server
│   ├── Dockerfile
│   ├── package.json
│   └── .env
├── frontend/
│   ├── src/
│   │   ├── assets/          # File aset statis / gambar
│   │   ├── components/      # Komponen UI (Navbar, NoteCard, LoadingUI, RateLimitedUI, dll.)
│   │   ├── lib/             # Helper (Axios client instance, Date Formatter)
│   │   ├── pages/           # Halaman aplikasi (Landing, Home, Detail, Create, Auth, Profile, dll.)
│   │   ├── App.jsx          # Setup routing & tema
│   │   ├── main.jsx         # Entry point React
│   │   └── index.css        # Konfigurasi CSS Tailwind
│   ├── Dockerfile
│   ├── package.json
│   └── .env
├── docker-compose.yml       # Konfigurasi Docker container untuk MongoDB & Redis
└── README.md
```

---

## 📡 Endpoint API

### **Autentikasi (`/api/auth`)**
| Method | Endpoint | Deskripsi | Proteksi |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/auth/register` | Mendaftarkan akun baru | Publik + Rate Limit |
| `POST` | `/api/auth/login` | Login pengguna & mendapatkan token JWT | Publik + Rate Limit |
| `GET` | `/api/auth/me` | Mengambil data pengguna yang sedang login | Bearer Token + Rate Limit |
| `PUT` | `/api/auth/me` | Memperbarui username pengguna | Bearer Token + Rate Limit |

### **Catatan (`/api/notes`)**
| Method | Endpoint | Deskripsi | Proteksi |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/notes` | Mengambil semua catatan milik user aktif | Bearer Token + Rate Limit |
| `GET` | `/api/notes/:id` | Mengambil detail satu catatan berdasarkan ID | Bearer Token + Rate Limit |
| `POST` | `/api/notes` | Membuat catatan baru | Bearer Token + Rate Limit |
| `PUT` | `/api/notes/:id` | Memperbarui catatan berdasarkan ID | Bearer Token + Rate Limit |
| `DELETE` | `/api/notes/:id` | Menghapus catatan berdasarkan ID | Bearer Token + Rate Limit |

---

## ⚙️ Panduan Menjalankan Project

### 1. Prasyarat
Pastikan di perangkat kamu sudah terpasang:
- [Node.js](https://nodejs.org/) (versi 18+)
- [Docker](https://www.docker.com/) & Docker Compose
- Git

---

### 2. Clone Repositori
```bash
git clone https://github.com/Rmtmln/VeBoard.git
cd VeBoard
```

---

### 3. Setup Database & Redis dengan Docker
Jalankan container MongoDB dan Redis:
```bash
docker compose up -d
```
> Database MongoDB akan berjalan pada port `27017` dan Redis pada port `6379`.

---

### 4. Konfigurasi Environment Variables (`.env`)

#### **Root (`.env`)**:
```env
DB_USER=admin
DB_PASSWORD=password
```

#### **Backend (`backend/.env`)**:
```env
PORT=5001
MONGO_URL=mongodb://admin:password@127.0.0.1:27017/ToDoAps?authSource=admin
REDIS_URL=redis://localhost:6379
FRONTEND_URL=http://localhost:5173
DB_USER=admin
DB_PASSWORD=password
JWT_SECRET=your_super_secret_jwt_key
```

#### **Frontend (`frontend/.env`)**:
```env
VITE_BACKEND_API_URL=http://localhost:5001
```

---

### 5. Jalankan Backend
Buka terminal dan masuk ke direktori `backend`:
```bash
cd backend
npm install
npm run dev
```
Backend akan berjalan di: `http://localhost:5001`

---

### 6. Jalankan Frontend
Buka terminal baru dan masuk ke direktori `frontend`:
```bash
cd frontend
npm install
npm run dev
```
Frontend akan berjalan di: `http://localhost:5173`

---

## 👤 Author

Dibuat oleh **[Rahmat / Xura (Vexura)](https://github.com/Rmtmln)**
