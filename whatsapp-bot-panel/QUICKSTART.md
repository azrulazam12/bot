# 🚀 Quick Start Guide

Panduan cepat untuk menjalankan Panel Bot WhatsApp dalam 5 menit!

## ⚡ Super Quick Start (3 Langkah)

### 1️⃣ Install Dependencies
```bash
cd whatsapp-bot-panel
npm install
```

### 2️⃣ Jalankan Development Server
```bash
npm run dev
```

### 3️⃣ Buka Browser
```
http://localhost:3000
```

**Login dengan:**
- Username: `admin`
- Password: `admin123`

🎉 **Selesai!** Panel sudah berjalan!

---

## 📱 Navigasi Cepat

Setelah login, Anda akan melihat sidebar dengan menu:

1. **📊 Dashboard** - Lihat statistik dan status bot
2. **🤖 Bot Control** - Start/Stop/Restart bot
3. **💬 Messages** - Monitor pesan masuk
4. **👥 Users** - Kelola pengguna
5. **👨‍👩‍👧‍👦 Groups** - Kelola grup
6. **⚡ Commands** - Lihat daftar command bot
7. **⚙️ Settings** - Konfigurasi bot

---

## 🎯 Fitur Utama yang Bisa Langsung Dicoba

### Dashboard
- ✅ Lihat status bot (online/offline)
- ✅ Statistik: total pesan, users, groups
- ✅ Pesan terbaru
- ✅ Quick actions

### Bot Control
- ✅ Klik "Start Bot" untuk menjalankan bot
- ✅ Klik "Stop Bot" untuk menghentikan bot
- ✅ Klik "Restart Bot" untuk restart
- ✅ Lihat logs real-time di bagian bawah

### Messages
- ✅ Filter pesan: Semua / Pribadi / Grup
- ✅ Lihat detail setiap pesan
- ✅ Pagination untuk navigasi

### Users
- ✅ Search user berdasarkan nama/nomor
- ✅ Lihat statistik user
- ✅ View detail atau block user

### Groups
- ✅ Search grup
- ✅ Lihat detail grup (members, messages)
- ✅ View atau leave dari grup

### Commands
- ✅ Search command
- ✅ Filter berdasarkan kategori
- ✅ Lihat cara penggunaan setiap command
- ✅ Test command

### Settings
- ✅ Edit informasi bot
- ✅ Masukkan API keys
- ✅ Toggle fitur bot (Auto Read, Anti Link, dll)
- ✅ Save changes

---

## 🎨 Tips UI

### Dark Mode
Panel otomatis mengikuti system preference Anda:
- Light mode di siang hari
- Dark mode di malam hari

### Responsive
Panel bekerja sempurna di:
- 📱 Mobile (portrait & landscape)
- 📱 Tablet
- 💻 Desktop
- 🖥️ Large screens

### Navigasi
- Klik menu di sidebar untuk berpindah halaman
- Klik logo "WA Bot Panel" untuk kembali ke dashboard
- Tombol "Logout" di bagian bawah sidebar

---

## 🔧 Troubleshooting Cepat

### Port 3000 sudah digunakan?
```bash
# Gunakan port lain
PORT=3001 npm run dev
```

### Error saat npm install?
```bash
# Hapus node_modules dan install ulang
rm -rf node_modules package-lock.json
npm install
```

### Panel tidak bisa diakses?
1. Pastikan `npm run dev` masih berjalan
2. Check terminal untuk error
3. Coba restart: Ctrl+C lalu `npm run dev` lagi

### Login tidak bisa?
1. Pastikan menggunakan: admin / admin123
2. Clear browser cache
3. Coba browser lain (Chrome/Firefox)

---

## 📚 Dokumentasi Lengkap

Untuk panduan lebih detail, baca:

1. **README.md** - Overview dan instalasi
2. **USAGE.md** - Panduan penggunaan lengkap setiap fitur
3. **INTEGRATION.md** - Cara integrasi dengan bot WhatsApp
4. **PANEL_SUMMARY.md** - Summary lengkap semua fitur

---

## 🚀 Production Build

Untuk deploy ke production:

```bash
# Build aplikasi
npm run build

# Jalankan production server
npm start
```

---

## 💡 Pro Tips

1. **Bookmark halaman** yang sering digunakan
2. **Gunakan search** untuk menemukan data dengan cepat
3. **Monitor logs** di Bot Control untuk debugging
4. **Check dashboard** secara rutin untuk statistik
5. **Update settings** sesuai kebutuhan Anda

---

## 🎯 Next Steps

Setelah familiar dengan panel:

1. ✅ Explore semua fitur
2. ✅ Customize settings sesuai kebutuhan
3. ✅ Baca INTEGRATION.md untuk integrasi dengan bot
4. ✅ Setup database untuk data persistence
5. ✅ Deploy ke production server

---

## 🆘 Butuh Bantuan?

- 📖 Baca dokumentasi lengkap di USAGE.md
- 🔧 Check INTEGRATION.md untuk integrasi
- 🐛 Lihat console browser untuk error
- 💬 Buat issue di repository

---

## 🎉 Selamat!

Anda sudah berhasil menjalankan Panel Bot WhatsApp!

Nikmati pengalaman mengelola bot dengan interface yang modern dan intuitif.

**Happy Bot Managing! 🤖✨**
