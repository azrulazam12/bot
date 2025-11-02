# 🚀 Deployment Guide

Panduan lengkap untuk deploy Panel Bot WhatsApp ke berbagai platform.

---

## 📋 Prerequisites

Sebelum deploy, pastikan:
- ✅ Build berhasil: `npm run build`
- ✅ Tidak ada error di console
- ✅ Semua fitur sudah ditest
- ✅ Environment variables sudah disiapkan

---

## 🌐 Deployment Options

### 1. Vercel (Recommended untuk Panel)

**Kelebihan:**
- ✅ Free tier generous
- ✅ Automatic deployments
- ✅ Global CDN
- ✅ Zero configuration
- ✅ Perfect untuk Next.js

**Langkah-langkah:**

#### A. Via Vercel CLI

```bash
# Install Vercel CLI
npm install -g vercel

# Login
vercel login

# Deploy
cd whatsapp-bot-panel
vercel

# Production deployment
vercel --prod
```

#### B. Via Vercel Dashboard

1. Push code ke GitHub
2. Buka [vercel.com](https://vercel.com)
3. Click "New Project"
4. Import repository
5. Configure:
   - Framework Preset: Next.js
   - Build Command: `npm run build`
   - Output Directory: `.next`
6. Click "Deploy"

**Environment Variables:**
```env
NODE_ENV=production
NEXT_PUBLIC_API_URL=https://your-domain.vercel.app
```

---

### 2. Netlify

**Kelebihan:**
- ✅ Free tier
- ✅ Easy setup
- ✅ Form handling
- ✅ Serverless functions

**Langkah-langkah:**

```bash
# Install Netlify CLI
npm install -g netlify-cli

# Login
netlify login

# Deploy
cd whatsapp-bot-panel
netlify deploy

# Production
netlify deploy --prod
```

**netlify.toml:**
```toml
[build]
  command = "npm run build"
  publish = ".next"

[[plugins]]
  package = "@netlify/plugin-nextjs"
```

---

### 3. VPS (Ubuntu/Debian)

**Kelebihan:**
- ✅ Full control
- ✅ Bisa run bot di server yang sama
- ✅ Custom configuration
- ✅ No vendor lock-in

**Langkah-langkah:**

#### A. Setup Server

```bash
# Update system
sudo apt update && sudo apt upgrade -y

# Install Node.js
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt install -y nodejs

# Install PM2
sudo npm install -g pm2

# Install Nginx
sudo apt install -y nginx

# Install Git
sudo apt install -y git
```

#### B. Clone & Setup Project

```bash
# Clone repository
cd /var/www
sudo git clone https://github.com/your-repo/whatsapp-bot-panel.git
cd whatsapp-bot-panel

# Install dependencies
sudo npm install

# Build
sudo npm run build

# Start with PM2
sudo pm2 start npm --name "bot-panel" -- start

# Save PM2 config
sudo pm2 save
sudo pm2 startup
```

#### C. Configure Nginx

```bash
# Create Nginx config
sudo nano /etc/nginx/sites-available/bot-panel
```

**Nginx Configuration:**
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
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
    }
}
```

```bash
# Enable site
sudo ln -s /etc/nginx/sites-available/bot-panel /etc/nginx/sites-enabled/

# Test Nginx config
sudo nginx -t

# Restart Nginx
sudo systemctl restart nginx
```

#### D. Setup SSL (Let's Encrypt)

```bash
# Install Certbot
sudo apt install -y certbot python3-certbot-nginx

# Get SSL certificate
sudo certbot --nginx -d your-domain.com

# Auto renewal
sudo certbot renew --dry-run
```

---

### 4. Docker

**Kelebihan:**
- ✅ Consistent environment
- ✅ Easy scaling
- ✅ Portable
- ✅ Isolation

**Dockerfile:**
```dockerfile
FROM node:18-alpine

WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm ci --only=production

# Copy app files
COPY . .

# Build app
RUN npm run build

# Expose port
EXPOSE 3000

# Start app
CMD ["npm", "start"]
```

**docker-compose.yml:**
```yaml
version: '3.8'

services:
  bot-panel:
    build: .
    ports:
      - "3000:3000"
    environment:
      - NODE_ENV=production
    restart: unless-stopped
    volumes:
      - ./data:/app/data
```

**Commands:**
```bash
# Build image
docker build -t bot-panel .

# Run container
docker run -d -p 3000:3000 --name bot-panel bot-panel

# With docker-compose
docker-compose up -d

# View logs
docker logs -f bot-panel

# Stop
docker stop bot-panel
```

---

### 5. Railway

**Kelebihan:**
- ✅ Simple deployment
- ✅ Free tier
- ✅ Database included
- ✅ Auto scaling

**Langkah-langkah:**

1. Push code ke GitHub
2. Buka [railway.app](https://railway.app)
3. Click "New Project"
4. Select "Deploy from GitHub repo"
5. Choose repository
6. Railway auto-detects Next.js
7. Click "Deploy"

**railway.json:**
```json
{
  "build": {
    "builder": "NIXPACKS"
  },
  "deploy": {
    "startCommand": "npm start",
    "restartPolicyType": "ON_FAILURE",
    "restartPolicyMaxRetries": 10
  }
}
```

---

### 6. Heroku

**Kelebihan:**
- ✅ Easy deployment
- ✅ Add-ons ecosystem
- ✅ CI/CD integration

**Langkah-langkah:**

```bash
# Install Heroku CLI
curl https://cli-assets.heroku.com/install.sh | sh

# Login
heroku login

# Create app
heroku create bot-panel-app

# Deploy
git push heroku main

# Open app
heroku open
```

**Procfile:**
```
web: npm start
```

---

## 🔐 Environment Variables

### Production Variables

```env
# Node Environment
NODE_ENV=production

# API URL
NEXT_PUBLIC_API_URL=https://your-domain.com

# Database (if using)
DATABASE_URL=postgresql://user:pass@host:5432/db

# JWT Secret (if using)
JWT_SECRET=your-super-secret-key-change-this

# Bot Configuration
BOT_PATH=/path/to/bot
BOT_SESSION_PATH=/path/to/session.json

# API Keys
API_VHTEAR=your-vhtear-key
API_MHANKBARBAR=your-mhankbar-key

# Admin Credentials (if using env)
ADMIN_USERNAME=admin
ADMIN_PASSWORD=your-secure-password
```

### Setting Environment Variables

**Vercel:**
```bash
vercel env add NEXT_PUBLIC_API_URL
```

**VPS:**
```bash
# Create .env.local
nano .env.local

# Or use PM2 ecosystem
pm2 start ecosystem.config.js
```

**Docker:**
```bash
docker run -e NODE_ENV=production -e API_URL=... bot-panel
```

---

## 📊 Monitoring & Logging

### PM2 Monitoring (VPS)

```bash
# Monitor processes
pm2 monit

# View logs
pm2 logs bot-panel

# View specific logs
pm2 logs bot-panel --lines 100

# Flush logs
pm2 flush

# Setup log rotation
pm2 install pm2-logrotate
```

### Vercel Analytics

```bash
# Install Vercel Analytics
npm install @vercel/analytics

# Add to app/layout.tsx
import { Analytics } from '@vercel/analytics/react';

export default function RootLayout({ children }) {
  return (
    <html>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
```

---

## 🔄 CI/CD Setup

### GitHub Actions

**.github/workflows/deploy.yml:**
```yaml
name: Deploy to Production

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    
    steps:
      - uses: actions/checkout@v2
      
      - name: Setup Node.js
        uses: actions/setup-node@v2
        with:
          node-version: '18'
      
      - name: Install dependencies
        run: npm ci
      
      - name: Build
        run: npm run build
      
      - name: Deploy to Vercel
        uses: amondnet/vercel-action@v20
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.ORG_ID }}
          vercel-project-id: ${{ secrets.PROJECT_ID }}
          vercel-args: '--prod'
```

---

## 🔒 Security Checklist

Before deploying to production:

- [ ] Change default admin credentials
- [ ] Set strong JWT secret
- [ ] Enable HTTPS/SSL
- [ ] Configure CORS properly
- [ ] Set secure headers
- [ ] Enable rate limiting
- [ ] Validate all inputs
- [ ] Hide sensitive data in logs
- [ ] Use environment variables
- [ ] Enable firewall
- [ ] Regular security updates
- [ ] Backup strategy

---

## 🚀 Performance Optimization

### Next.js Optimization

```javascript
// next.config.ts
const nextConfig = {
  // Enable compression
  compress: true,
  
  // Image optimization
  images: {
    domains: ['your-domain.com'],
    formats: ['image/avif', 'image/webp'],
  },
  
  // Enable SWC minification
  swcMinify: true,
  
  // Production source maps
  productionBrowserSourceMaps: false,
};
```

### Caching Strategy

```nginx
# Nginx caching
location /_next/static {
    expires 365d;
    add_header Cache-Control "public, immutable";
}

location /static {
    expires 365d;
    add_header Cache-Control "public, immutable";
}
```

---

## 📈 Scaling

### Horizontal Scaling (Multiple Instances)

**PM2 Cluster Mode:**
```bash
pm2 start npm --name bot-panel -i max -- start
```

**Docker Swarm:**
```bash
docker swarm init
docker service create --replicas 3 -p 3000:3000 bot-panel
```

### Vertical Scaling (More Resources)

**VPS:**
- Upgrade RAM
- Add more CPU cores
- Use SSD storage

**Cloud:**
- Scale instance size
- Add load balancer
- Use CDN

---

## 🔧 Troubleshooting

### Build Errors

```bash
# Clear cache
rm -rf .next node_modules
npm install
npm run build
```

### Port Already in Use

```bash
# Find process
lsof -i :3000

# Kill process
kill -9 <PID>

# Or use different port
PORT=3001 npm start
```

### Memory Issues

```bash
# Increase Node memory
NODE_OPTIONS="--max-old-space-size=4096" npm start

# PM2 with memory limit
pm2 start npm --name bot-panel --max-memory-restart 500M -- start
```

---

## 📚 Post-Deployment

### 1. Test Everything
- [ ] Login functionality
- [ ] All pages load
- [ ] API endpoints work
- [ ] Bot control works
- [ ] Settings save properly

### 2. Setup Monitoring
- [ ] Uptime monitoring (UptimeRobot)
- [ ] Error tracking (Sentry)
- [ ] Analytics (Google Analytics)
- [ ] Performance monitoring

### 3. Backup Strategy
- [ ] Database backups
- [ ] Code backups
- [ ] Configuration backups
- [ ] Automated backup schedule

### 4. Documentation
- [ ] Update README with production URL
- [ ] Document deployment process
- [ ] Create runbook for issues
- [ ] Share credentials securely

---

## 🎉 Success!

Panel Anda sekarang sudah live di production! 🚀

**Next Steps:**
1. Monitor performance
2. Collect user feedback
3. Plan improvements
4. Regular maintenance

**Useful Commands:**
```bash
# Check status
pm2 status

# View logs
pm2 logs

# Restart
pm2 restart bot-panel

# Update code
git pull
npm install
npm run build
pm2 restart bot-panel
```

---

## 📞 Support

Jika ada masalah saat deployment:
1. Check logs untuk error messages
2. Verify environment variables
3. Test locally first
4. Check firewall/security groups
5. Review documentation

Happy Deploying! 🎊
