# Integrasi Panel dengan Bot WhatsApp

Panduan untuk mengintegrasikan panel admin dengan bot WhatsApp Anda.

## 📋 Prerequisites

- Bot WhatsApp yang sudah berjalan (menggunakan Baileys)
- Node.js v18 atau lebih tinggi
- Database (MongoDB/PostgreSQL/MySQL) - opsional

## 🔌 Cara Integrasi

### 1. Setup Backend Connection

Buat file `lib/bot-connection.ts`:

```typescript
import { WAConnection } from "@adiwajshing/baileys";

let botInstance: WAConnection | null = null;

export function getBotInstance() {
  return botInstance;
}

export function setBotInstance(instance: WAConnection) {
  botInstance = instance;
}

export function getBotStatus() {
  if (!botInstance) return "offline";
  return botInstance.state === "open" ? "online" : "offline";
}
```

### 2. Update API Routes

Edit `app/api/bot/status/route.ts`:

```typescript
import { NextResponse } from "next/server";
import { getBotInstance, getBotStatus } from "@/lib/bot-connection";

export async function GET() {
  const bot = getBotInstance();
  const status = getBotStatus();
  
  return NextResponse.json({
    status,
    uptime: bot ? process.uptime() : 0,
    memory: process.memoryUsage().heapUsed / 1024 / 1024,
    connection: status === "online" ? "stable" : "disconnected",
  });
}
```

### 3. Implementasi Bot Control

Edit `app/api/bot/control/route.ts`:

```typescript
import { NextResponse } from "next/server";
import { getBotInstance } from "@/lib/bot-connection";
import { exec } from "child_process";

export async function POST(request: Request) {
  const { action } = await request.json();
  
  try {
    switch (action) {
      case "start":
        // Start bot process
        exec("node ../vvipbot-wa-main/index.js &");
        break;
      case "stop":
        // Stop bot process
        const bot = getBotInstance();
        if (bot) await bot.close();
        break;
      case "restart":
        // Restart bot
        const botInstance = getBotInstance();
        if (botInstance) await botInstance.close();
        exec("node ../vvipbot-wa-main/index.js &");
        break;
    }
    
    return NextResponse.json({
      success: true,
      message: `Bot ${action} command executed successfully`,
    });
  } catch (error) {
    return NextResponse.json({
      success: false,
      message: error.message,
    }, { status: 500 });
  }
}
```

### 4. Real-time Updates dengan WebSocket

Install Socket.IO:

```bash
npm install socket.io socket.io-client
```

Buat `lib/socket.ts`:

```typescript
import { Server } from "socket.io";

let io: Server;

export function initSocket(server: any) {
  io = new Server(server);
  
  io.on("connection", (socket) => {
    console.log("Client connected");
    
    socket.on("disconnect", () => {
      console.log("Client disconnected");
    });
  });
  
  return io;
}

export function emitBotStatus(status: any) {
  if (io) {
    io.emit("bot-status", status);
  }
}

export function emitNewMessage(message: any) {
  if (io) {
    io.emit("new-message", message);
  }
}
```

### 5. Database Integration

Install Prisma (contoh):

```bash
npm install @prisma/client
npm install -D prisma
npx prisma init
```

Buat schema `prisma/schema.prisma`:

```prisma
datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

generator client {
  provider = "prisma-client-js"
}

model Message {
  id        Int      @id @default(autoincrement())
  sender    String
  phone     String
  message   String
  type      String
  isGroup   Boolean
  createdAt DateTime @default(now())
}

model User {
  id           Int      @id @default(autoincrement())
  name         String
  phone        String   @unique
  messageCount Int      @default(0)
  lastActive   DateTime @default(now())
  status       String   @default("active")
}

model Group {
  id           Int      @id @default(autoincrement())
  name         String
  members      Int
  messageCount Int      @default(0)
  lastActive   DateTime @default(now())
  status       String   @default("active")
}
```

### 6. Update Bot Code

Di file bot WhatsApp (`vvipbot-wa-main/index.js`), tambahkan:

```javascript
// Import panel connection
const axios = require('axios');

// Setiap kali ada pesan baru
conn.on('message-new', async(m) => {
  // ... existing code ...
  
  // Send to panel
  try {
    await axios.post('http://localhost:3000/api/messages', {
      sender: m.key.remoteJid,
      message: m.message.conversation,
      type: 'text',
      isGroup: m.key.remoteJid.includes('@g.us')
    });
  } catch (error) {
    console.error('Failed to send to panel:', error);
  }
});
```

## 🔐 Security

1. **Environment Variables**

Buat `.env.local`:

```env
DATABASE_URL="postgresql://user:password@localhost:5432/botdb"
JWT_SECRET="your-secret-key"
NEXT_PUBLIC_API_URL="http://localhost:3000"
BOT_PATH="../vvipbot-wa-main"
```

2. **Authentication**

Implementasi JWT untuk autentikasi yang lebih aman:

```bash
npm install jsonwebtoken bcryptjs
```

3. **Rate Limiting**

Install rate limiter:

```bash
npm install express-rate-limit
```

## 🚀 Deployment

### Vercel (Panel Only)

```bash
npm install -g vercel
vercel
```

### VPS (Panel + Bot)

1. Install PM2:
```bash
npm install -g pm2
```

2. Start bot:
```bash
cd vvipbot-wa-main
pm2 start index.js --name whatsapp-bot
```

3. Start panel:
```bash
cd whatsapp-bot-panel
pm2 start npm --name bot-panel -- start
```

4. Setup Nginx reverse proxy:
```nginx
server {
    listen 80;
    server_name your-domain.com;
    
    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

## 📊 Monitoring

Tambahkan monitoring dengan PM2:

```bash
pm2 monit
pm2 logs whatsapp-bot
pm2 logs bot-panel
```

## 🐛 Troubleshooting

### Bot tidak terdeteksi
- Pastikan bot sudah berjalan
- Check koneksi database
- Verify API endpoints

### Real-time tidak bekerja
- Check WebSocket connection
- Verify CORS settings
- Check firewall rules

## 📚 Resources

- [Baileys Documentation](https://github.com/adiwajshing/Baileys)
- [Next.js Documentation](https://nextjs.org/docs)
- [Socket.IO Documentation](https://socket.io/docs/)
- [Prisma Documentation](https://www.prisma.io/docs)

## 💡 Tips

1. Gunakan environment variables untuk konfigurasi
2. Implementasi logging yang baik
3. Setup backup otomatis untuk database
4. Monitor resource usage
5. Implementasi error handling yang proper

## 🤝 Support

Jika ada pertanyaan atau masalah, silakan buat issue di repository.
