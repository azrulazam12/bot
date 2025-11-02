# WhatsApp Bot Panel

Panel admin modern untuk mengelola WhatsApp Bot dengan antarmuka yang intuitif dan responsif.

## 🚀 Fitur

- **Dashboard** - Statistik lengkap bot (total pesan, pengguna, grup)
- **Bot Control** - Start/Stop/Restart bot dengan monitoring real-time
- **Messages Monitor** - Monitor pesan masuk secara real-time
- **Users Management** - Kelola daftar pengguna bot
- **Groups Management** - Kelola grup yang menggunakan bot
- **Commands List** - Daftar lengkap perintah bot dengan kategori
- **Settings** - Konfigurasi bot (API keys, nama bot, owner info)

## 🛠️ Tech Stack

- **Next.js 15** - React framework dengan App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Modern styling
- **React 19** - Latest React features

## 📦 Instalasi

1. Install dependencies:
```bash
npm install
```

2. Jalankan development server:
```bash
npm run dev
```

3. Buka browser dan akses:
```
http://localhost:3000
```

## 🔐 Login

Default credentials:
- **Username**: admin
- **Password**: admin123

## 📁 Struktur Project

```
whatsapp-bot-panel/
├── app/
│   ├── api/              # API routes
│   ├── dashboard/        # Dashboard pages
│   ├── login/           # Login page
│   ├── globals.css      # Global styles
│   ├── layout.tsx       # Root layout
│   └── page.tsx         # Home page
├── components/          # Reusable components
│   └── Sidebar.tsx      # Sidebar navigation
├── public/             # Static files
└── package.json        # Dependencies

```

## 🎨 Fitur UI

- ✅ Responsive design (mobile & desktop)
- ✅ Dark mode support
- ✅ Modern gradient design
- ✅ Smooth animations
- ✅ Clean interface tanpa icon libraries

## 🔧 Konfigurasi

Edit file `app/dashboard/settings/page.tsx` untuk mengubah konfigurasi default bot.

## 📝 Build Production

```bash
npm run build
npm start
```

## 🤝 Integrasi dengan Bot WhatsApp

Panel ini dirancang untuk bekerja dengan bot WhatsApp yang menggunakan Baileys library. 
Untuk mengintegrasikan dengan bot Anda:

1. Update API routes di `app/api/` untuk terhubung dengan bot
2. Implementasikan WebSocket untuk real-time updates
3. Hubungkan dengan database untuk menyimpan data

## 📄 License

ISC

## 👨‍💻 Author

Created with ❤️ for WhatsApp Bot Management
