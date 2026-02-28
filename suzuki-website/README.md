# 🚗 Suzuki Mobil Garut - Website Dealer Resmi

Website dealer Suzuki yang modern, minimalis, dan responsif dengan backend untuk manajemen banner, promo, dan harga kendaraan.

## ✨ Fitur

### Frontend (Website Utama)
- 🎨 **Desain Modern & Minimalis** - UI bersih dengan tipografi Inter
- 📱 **Fully Responsive** - Optimal di semua ukuran layar
- 🎠 **Hero Banner Slider** - Slider otomatis dengan touch/swipe support
- 🚗 **Katalog Kendaraan** - Grid kendaraan dengan filter berdasarkan tipe
- 🏷️ **Promo Ticker** - Ticker berjalan untuk promo aktif
- 📊 **Animasi Counter** - Statistik dealer yang animatif
- 💬 **Integrasi WhatsApp** - Tombol WA floating & form kontak via WA
- 🔝 **Back to Top** - Tombol kembali ke atas
- 🎭 **Modal Detail Kendaraan** - Popup detail kendaraan

### Backend (API Server)
- 🖼️ **Manajemen Banner** - CRUD banner/slider dengan upload gambar
- 🏷️ **Manajemen Promo** - CRUD promo & penawaran spesial
- 🚗 **Manajemen Kendaraan** - CRUD katalog kendaraan dengan foto
- ⚙️ **Pengaturan Website** - Konfigurasi info dealer, kontak, sosmed
- 📁 **Upload Gambar** - Upload & manajemen gambar otomatis
- 💾 **JSON Database** - Penyimpanan data sederhana tanpa database eksternal

### Admin Panel
- 📊 **Dashboard** - Ringkasan statistik website
- 🖼️ **Kelola Banner** - Tambah/edit/hapus banner dengan preview real-time
- 🏷️ **Kelola Promo** - Tambah/edit/hapus promo & penawaran
- 🚗 **Kelola Kendaraan** - Tambah/edit/hapus kendaraan dengan foto
- ⚙️ **Pengaturan** - Edit info dealer, kontak, media sosial, warna tema

## 🚀 Cara Menjalankan

### Prasyarat
- Node.js v16+ 
- npm

### Instalasi

```bash
# Clone repository
git clone <repo-url>
cd suzuki-website

# Install dependencies
cd backend
npm install

# Jalankan server
npm start
```

### Akses Website
- **Website Utama**: http://localhost:3001
- **Admin Panel**: http://localhost:3001/admin/
- **API**: http://localhost:3001/api/

## 📡 API Endpoints

### Banners
| Method | Endpoint | Deskripsi |
|--------|----------|-----------|
| GET | `/api/banners` | Ambil semua banner |
| GET | `/api/banners?active=true` | Ambil banner aktif |
| GET | `/api/banners/:id` | Ambil banner by ID |
| POST | `/api/banners` | Buat banner baru |
| PUT | `/api/banners/:id` | Update banner |
| DELETE | `/api/banners/:id` | Hapus banner |

### Promos
| Method | Endpoint | Deskripsi |
|--------|----------|-----------|
| GET | `/api/promos` | Ambil semua promo |
| GET | `/api/promos?active=true` | Ambil promo aktif |
| POST | `/api/promos` | Buat promo baru |
| PUT | `/api/promos/:id` | Update promo |
| DELETE | `/api/promos/:id` | Hapus promo |

### Cars
| Method | Endpoint | Deskripsi |
|--------|----------|-----------|
| GET | `/api/cars` | Ambil semua kendaraan |
| GET | `/api/cars?active=true` | Ambil kendaraan aktif |
| POST | `/api/cars` | Tambah kendaraan baru |
| PUT | `/api/cars/:id` | Update kendaraan |
| DELETE | `/api/cars/:id` | Hapus kendaraan |

### Settings
| Method | Endpoint | Deskripsi |
|--------|----------|-----------|
| GET | `/api/settings` | Ambil pengaturan |
| PUT | `/api/settings` | Update pengaturan |

## 📁 Struktur Proyek

```
suzuki-website/
├── backend/
│   ├── server.js          # Express server & API routes
│   ├── package.json
│   ├── data/              # JSON database files
│   │   ├── banners.json
│   │   ├── promos.json
│   │   ├── cars.json
│   │   └── settings.json
│   └── uploads/           # Uploaded images
└── frontend/
    ├── index.html         # Halaman utama
    ├── css/
    │   └── style.css      # Stylesheet utama
    ├── js/
    │   └── main.js        # JavaScript utama
    └── admin/
        ├── index.html     # Admin panel
        ├── admin.css      # Admin stylesheet
        └── admin.js       # Admin JavaScript
```

## 🎨 Kustomisasi

### Mengubah Warna Tema
Buka Admin Panel → Pengaturan → Tampilan Website, ubah:
- **Warna Utama**: Warna navbar, footer, tombol
- **Warna Aksen**: Warna highlight, badge, aksen

### Menambah Banner
1. Buka Admin Panel → Banner / Slider
2. Klik "Tambah Banner"
3. Isi judul, subtitle, deskripsi
4. Pilih warna background & teks
5. Upload gambar (opsional)
6. Simpan

### Menambah Promo
1. Buka Admin Panel → Promo & Harga
2. Klik "Tambah Promo"
3. Isi detail promo
4. Aktifkan promo
5. Simpan

## 🛠️ Teknologi

- **Frontend**: HTML5, CSS3, Vanilla JavaScript
- **Backend**: Node.js, Express.js
- **Database**: JSON files (file-based)
- **Upload**: Multer
- **Font**: Inter (Google Fonts)
- **Icons**: Font Awesome 6

## 📝 Lisensi

MIT License - Bebas digunakan dan dimodifikasi.
