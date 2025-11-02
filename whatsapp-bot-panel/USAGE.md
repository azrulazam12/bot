# Panduan Penggunaan Panel Bot WhatsApp

## 🚀 Quick Start

### 1. Instalasi

```bash
cd whatsapp-bot-panel
npm install
```

### 2. Jalankan Development Server

```bash
npm run dev
```

Buka browser dan akses: `http://localhost:3000`

### 3. Login

Gunakan kredensial default:
- **Username**: `admin`
- **Password**: `admin123`

## 📱 Fitur-Fitur Panel

### 1. Dashboard (Halaman Utama)

**Fungsi:**
- Melihat statistik bot secara keseluruhan
- Monitor status bot (online/offline)
- Melihat total pesan, pengguna, dan grup
- Quick actions untuk operasi cepat
- Pesan terbaru yang masuk

**Cara Menggunakan:**
1. Setelah login, Anda akan langsung masuk ke Dashboard
2. Lihat status bot di banner atas (hijau = online, merah = offline)
3. Statistik ditampilkan dalam card yang mudah dibaca
4. Scroll ke bawah untuk melihat aktivitas terbaru

### 2. Bot Control

**Fungsi:**
- Start/Stop/Restart bot
- Monitor uptime bot
- Melihat penggunaan memory
- Membaca log bot real-time

**Cara Menggunakan:**
1. Klik menu "Bot Control" di sidebar
2. Gunakan tombol:
   - **Start Bot**: Menjalankan bot (jika offline)
   - **Stop Bot**: Menghentikan bot (jika online)
   - **Restart Bot**: Restart bot (kapan saja)
3. Monitor log di bagian bawah untuk melihat aktivitas bot
4. Perhatikan info uptime, memory, dan connection status

**Tips:**
- Restart bot jika mengalami masalah koneksi
- Monitor memory usage untuk menghindari crash
- Check log secara berkala untuk error

### 3. Messages Monitor

**Fungsi:**
- Monitor semua pesan yang masuk
- Filter pesan (semua/pribadi/grup)
- Melihat detail pengirim
- Pagination untuk navigasi pesan

**Cara Menggunakan:**
1. Klik menu "Messages" di sidebar
2. Gunakan tab filter:
   - **Semua**: Tampilkan semua pesan
   - **Pribadi**: Hanya pesan pribadi
   - **Grup**: Hanya pesan dari grup
3. Lihat detail setiap pesan:
   - Nama pengirim
   - Nomor telepon
   - Isi pesan
   - Waktu diterima
   - Badge "Grup" jika dari grup
4. Gunakan pagination untuk melihat pesan lainnya

**Tips:**
- Gunakan filter untuk fokus pada jenis pesan tertentu
- Monitor pesan untuk melihat command yang sering digunakan

### 4. Users Management

**Fungsi:**
- Melihat daftar semua pengguna
- Search pengguna berdasarkan nama/nomor
- Melihat statistik per pengguna
- Block/unblock pengguna
- Melihat aktivitas terakhir

**Cara Menggunakan:**
1. Klik menu "Users" di sidebar
2. Lihat statistik di bagian atas:
   - Total users
   - Active users
   - Inactive users
   - Blocked users
3. Gunakan search bar untuk mencari pengguna
4. Lihat detail di tabel:
   - Nama dan avatar
   - Nomor telepon
   - Jumlah pesan
   - Last active
   - Status (active/inactive/blocked)
5. Gunakan tombol action:
   - **View**: Lihat detail lengkap
   - **Block**: Block pengguna

**Tips:**
- Search untuk menemukan pengguna spesifik dengan cepat
- Monitor last active untuk melihat pengguna aktif
- Block pengguna yang spam atau abuse

### 5. Groups Management

**Fungsi:**
- Melihat semua grup yang menggunakan bot
- Monitor aktivitas grup
- Melihat jumlah member per grup
- Leave dari grup

**Cara Menggunakan:**
1. Klik menu "Groups" di sidebar
2. Lihat statistik grup di bagian atas
3. Gunakan search untuk mencari grup
4. Setiap card grup menampilkan:
   - Nama grup
   - Status (active/inactive)
   - Jumlah members
   - Total messages
   - Last active
5. Gunakan tombol:
   - **View**: Lihat detail grup
   - **Leave**: Keluar dari grup

**Tips:**
- Monitor grup dengan aktivitas tinggi
- Leave dari grup yang tidak aktif atau spam
- Perhatikan jumlah member untuk mengelola resource

### 6. Commands List

**Fungsi:**
- Melihat semua command bot yang tersedia
- Filter command berdasarkan kategori
- Search command
- Test command
- Melihat usage/cara pakai

**Cara Menggunakan:**
1. Klik menu "Commands" di sidebar
2. Lihat statistik command di atas
3. Gunakan search untuk mencari command spesifik
4. Filter berdasarkan kategori:
   - Download
   - Fun
   - Tools
   - Edukasi
   - Picture
   - Others
5. Setiap command menampilkan:
   - Nama command (contoh: .ytmp3)
   - Deskripsi fungsi
   - Cara penggunaan
   - Status (active/inactive)
6. Klik tombol "Test" untuk mencoba command

**Kategori Command:**

**Download:**
- `.ytmp3` - Download audio YouTube
- `.ytmp4` - Download video YouTube
- `.ig` - Download Instagram
- `.fb` - Download Facebook

**Fun:**
- `.say` - Bot mengulangi teks
- `.bucin` - Kata-kata bucin
- `.gombal` - Kata-kata gombal
- `.puisi` - Puisi random

**Tools:**
- `.sticker` - Buat sticker dari gambar
- `.ocr` - Extract text dari gambar
- `.shortlink` - Buat short link

**Edukasi:**
- `.quran` - Al-Qur'an per surah
- `.brainly` - Cari jawaban Brainly
- `.wiki` - Wikipedia search
- `.kbbi` - Kamus KBBI

**Picture:**
- `.cecan` - Random foto cecan
- `.anime` - Random foto anime
- `.wallpaper` - Random wallpaper

**Others:**
- `.jadwalsholat` - Jadwal sholat
- `.covid` - Info COVID-19
- `.cuaca` - Info cuaca

### 7. Settings

**Fungsi:**
- Konfigurasi informasi bot
- Set API keys
- Toggle fitur bot
- Simpan perubahan

**Cara Menggunakan:**

**Bot Information:**
1. Klik menu "Settings" di sidebar
2. Edit informasi bot:
   - Bot Name
   - Owner Name
   - Owner Phone
   - Instagram
   - Active Time

**API Keys:**
3. Masukkan API keys:
   - API Vhtear
   - API Mhankbarbar

**Bot Features:**
4. Toggle fitur-fitur:
   - **Auto Read**: Bot otomatis baca pesan
   - **Auto Typing**: Tampilkan status typing
   - **Anti Link**: Hapus link di grup
   - **Welcome Message**: Pesan sambutan member baru
   - **Public Mode**: Bot bisa digunakan semua orang

5. Klik "Save Changes" untuk menyimpan
6. Klik "Reset" untuk kembali ke default

**Tips:**
- Simpan API keys dengan aman
- Aktifkan Auto Read untuk responsif
- Gunakan Anti Link untuk grup yang rapi
- Public Mode OFF jika ingin bot private

## 🎨 Tips Penggunaan

### Navigasi
- Gunakan sidebar untuk berpindah halaman
- Klik logo untuk kembali ke dashboard
- Tombol logout di bagian bawah sidebar

### Dark Mode
- Panel otomatis mengikuti system preference
- Mendukung light dan dark mode

### Responsive
- Panel bisa diakses dari desktop dan mobile
- Layout otomatis menyesuaikan ukuran layar

### Performance
- Data di-refresh otomatis setiap 5 detik
- Gunakan search dan filter untuk performa lebih baik

## 🔒 Keamanan

### Ganti Password Default
1. Edit file `app/login/page.tsx`
2. Cari bagian authentication
3. Ganti username dan password
4. Atau implementasi database untuk user management

### Proteksi API
1. Tambahkan middleware authentication
2. Gunakan JWT token
3. Implementasi rate limiting
4. Validasi input

## 🐛 Troubleshooting

### Panel tidak bisa diakses
- Pastikan `npm run dev` berjalan
- Check port 3000 tidak digunakan aplikasi lain
- Coba restart development server

### Login gagal
- Pastikan menggunakan kredensial yang benar
- Clear browser cache
- Check console browser untuk error

### Data tidak muncul
- Pastikan bot sudah berjalan
- Check API connection
- Lihat console untuk error

### Build error
- Hapus folder `.next`
- Jalankan `npm install` ulang
- Jalankan `npm run build` lagi

## 📞 Support

Jika mengalami masalah atau butuh bantuan:
1. Check dokumentasi di README.md
2. Lihat INTEGRATION.md untuk integrasi dengan bot
3. Check error di console browser
4. Buat issue di repository

## 🎯 Best Practices

1. **Monitoring Rutin**
   - Check dashboard setiap hari
   - Monitor memory usage
   - Review logs untuk error

2. **User Management**
   - Block user yang spam
   - Monitor user aktif
   - Respond to feedback

3. **Group Management**
   - Leave grup yang tidak aktif
   - Monitor aktivitas grup
   - Set rules yang jelas

4. **Command Management**
   - Disable command yang tidak digunakan
   - Test command secara berkala
   - Update command sesuai kebutuhan

5. **Settings**
   - Backup konfigurasi
   - Update API keys secara berkala
   - Review fitur yang aktif

## 🚀 Next Steps

Setelah familiar dengan panel:
1. Integrasikan dengan bot WhatsApp (lihat INTEGRATION.md)
2. Setup database untuk data persistence
3. Implementasi WebSocket untuk real-time updates
4. Deploy ke production server
5. Setup monitoring dan alerting

Selamat menggunakan Panel Bot WhatsApp! 🎉
