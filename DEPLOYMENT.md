# Deployment Guide - SESSIYA BOT

Complete guide for deploying SESSIYA BOT to production.

## 🌐 Deployment Options

### Option 1: Vercel (Recommended - Easiest)
### Option 2: Railway
### Option 3: Docker + VPS

---

## 🚀 Option 1: Vercel Deployment

### Why Vercel?
- ✅ Zero-config Next.js deployment
- ✅ Automatic HTTPS
- ✅ Global CDN
- ✅ Free tier available
- ✅ Easy environment variables
- ✅ Built-in preview deployments

### Prerequisites
- Vercel account (https://vercel.com)
- GitHub/GitLab account
- PostgreSQL database (Neon, Supabase, etc.)

### Step 1: Prepare Database

Use a managed PostgreSQL service:

**Neon (Recommended)**
1. Go to https://neon.tech
2. Create free account
3. Create new project
4. Copy connection string
5. Format: `postgresql://user:pass@host/db?sslmode=require`

**Supabase**
1. Go to https://supabase.com
2. Create project
3. Go to Settings → Database
4. Copy connection string (use pooler for serverless)

### Step 2: Push to GitHub

```bash
# Initialize git (if not done)
git init
git add .
git commit -m "Initial commit - SESSIYA BOT"

# Create GitHub repo and push
git remote add origin https://github.com/yourusername/sessiya-bot.git
git branch -M main
git push -u origin main
```

### Step 3: Deploy to Vercel

```bash
# Install Vercel CLI
npm install -g vercel

# Login
vercel login

# Deploy
vercel

# Follow prompts:
# - Set up and deploy? Yes
# - Which scope? Your account
# - Link to existing project? No
# - Project name? sessiya-bot
# - Directory? ./
# - Override settings? No
```

### Step 4: Configure Environment Variables

In Vercel Dashboard:
1. Go to your project
2. Settings → Environment Variables
3. Add these variables:

```
DATABASE_URL=postgresql://user:pass@host/db?sslmode=require
TELEGRAM_BOT_TOKEN=your_bot_token
TELEGRAM_BOT_USERNAME=your_bot_username
ADMIN_TELEGRAM_IDS=123456789,987654321
NEXT_PUBLIC_APP_URL=https://your-app.vercel.app
```

### Step 5: Setup Database Schema

```bash
# From your local machine with DATABASE_URL in .env
npm run db:push

# Or use Prisma Studio
npx prisma studio
```

### Step 6: Configure Telegram Bot

1. Go to @BotFather in Telegram
2. Send `/mybots`
3. Select your bot
4. Bot Settings → Menu Button
5. Edit Menu Button URL
6. Enter: `https://your-app.vercel.app`
7. Button text: `Testni boshlash`

### Step 7: Test Production

1. Open bot in Telegram
2. Click menu button
3. Mini App should open
4. Test authentication
5. Take a test
6. Verify certificate generation

### Vercel Deployment Tips

**Automatic Deploys**
- Push to `main` branch = auto deploy to production
- Push to other branches = preview deployments

**View Logs**
```bash
vercel logs your-deployment-url
```

**Redeploy**
```bash
vercel --prod
```

---

## 🚂 Option 2: Railway Deployment

### Why Railway?
- ✅ Includes PostgreSQL
- ✅ Simple pricing
- ✅ Docker support
- ✅ GitHub integration

### Step 1: Setup Railway

1. Go to https://railway.app
2. Sign up with GitHub
3. Create new project
4. Add PostgreSQL service

### Step 2: Get Database URL

1. Click PostgreSQL service
2. Variables tab
3. Copy `DATABASE_URL`

### Step 3: Deploy App

1. Click "New" → "GitHub Repo"
2. Select your repository
3. Railway auto-detects Next.js

### Step 4: Add Environment Variables

In Railway dashboard:
```
DATABASE_URL=(from PostgreSQL service)
TELEGRAM_BOT_TOKEN=your_token
TELEGRAM_BOT_USERNAME=your_bot
ADMIN_TELEGRAM_IDS=123456789,987654321
NEXT_PUBLIC_APP_URL=https://your-app.up.railway.app
```

### Step 5: Setup Database

```bash
# Connect to Railway PostgreSQL
npx prisma db push
npx prisma db seed
```

### Step 6: Configure Telegram Bot

Same as Vercel, use Railway URL.

---

## 🐳 Option 3: Docker + VPS

### Why Docker?
- ✅ Full control
- ✅ Reproducible environment
- ✅ Works anywhere

### Create Dockerfile

```dockerfile
# Dockerfile
FROM node:18-alpine AS base

# Install dependencies only when needed
FROM base AS deps
RUN apk add --no-cache libc6-compat
WORKDIR /app

# Install dependencies
COPY package.json package-lock.json* ./
RUN npm ci

# Rebuild the source code only when needed
FROM base AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .

# Generate Prisma Client
RUN npx prisma generate

# Build Next.js
RUN npm run build

# Production image
FROM base AS runner
WORKDIR /app

ENV NODE_ENV production

RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nextjs

COPY --from=builder /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

USER nextjs

EXPOSE 3000

ENV PORT 3000

CMD ["node", "server.js"]
```

### Create docker-compose.yml

```yaml
version: '3.8'

services:
  postgres:
    image: postgres:15-alpine
    environment:
      POSTGRES_USER: sessiya
      POSTGRES_PASSWORD: your_secure_password
      POSTGRES_DB: sessiya_bot
    volumes:
      - postgres_data:/var/lib/postgresql/data
    ports:
      - "5432:5432"

  app:
    build: .
    ports:
      - "3000:3000"
    environment:
      DATABASE_URL: postgresql://sessiya:your_secure_password@postgres:5432/sessiya_bot
      TELEGRAM_BOT_TOKEN: ${TELEGRAM_BOT_TOKEN}
      TELEGRAM_BOT_USERNAME: ${TELEGRAM_BOT_USERNAME}
      ADMIN_TELEGRAM_IDS: ${ADMIN_TELEGRAM_IDS}
      NEXT_PUBLIC_APP_URL: https://your-domain.com
    depends_on:
      - postgres

volumes:
  postgres_data:
```

### Deploy to VPS

```bash
# On your VPS (Ubuntu/Debian)

# Install Docker
curl -fsSL https://get.docker.com -o get-docker.sh
sh get-docker.sh

# Install Docker Compose
sudo apt-get install docker-compose

# Clone repository
git clone https://github.com/yourusername/sessiya-bot.git
cd sessiya-bot

# Create .env file
nano .env
# Add your environment variables

# Build and run
docker-compose up -d

# Check logs
docker-compose logs -f

# Setup database
docker-compose exec app npx prisma db push
docker-compose exec app npx prisma db seed
```

### Setup Nginx Reverse Proxy

```nginx
# /etc/nginx/sites-available/sessiya-bot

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

```bash
# Enable site
sudo ln -s /etc/nginx/sites-available/sessiya-bot /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl reload nginx

# Setup SSL with Let's Encrypt
sudo apt-get install certbot python3-certbot-nginx
sudo certbot --nginx -d your-domain.com
```

---

## 🔒 Security Checklist

### Environment Variables
- [ ] Never commit `.env` to git
- [ ] Use strong database passwords
- [ ] Rotate bot token if exposed
- [ ] Keep admin IDs private

### Database
- [ ] Use SSL connections in production
- [ ] Regular backups configured
- [ ] Strong passwords
- [ ] Limited access permissions

### Application
- [ ] HTTPS enabled (automatic with Vercel/Railway)
- [ ] CORS configured properly
- [ ] Rate limiting on announcements
- [ ] Error messages don't expose internals

---

## 📊 Monitoring & Maintenance

### Logging

**Vercel**
- Dashboard → Logs
- Real-time logs
- Filter by deployment

**Railway**
- Click service → Logs
- Real-time streaming

**Docker**
```bash
docker-compose logs -f
```

### Database Backups

**Manual Backup**
```bash
pg_dump $DATABASE_URL > backup_$(date +%Y%m%d).sql
```

**Automated (cron)**
```bash
# Add to crontab
0 2 * * * pg_dump $DATABASE_URL > /backups/backup_$(date +\%Y\%m\%d).sql
```

### Health Checks

Create `/app/api/health/route.ts`:
```typescript
import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET() {
  try {
    await prisma.$queryRaw`SELECT 1`;
    return NextResponse.json({ status: 'healthy' });
  } catch (error) {
    return NextResponse.json({ status: 'unhealthy' }, { status: 500 });
  }
}
```

---

## 🚨 Troubleshooting

### "Build failed"
- Check Node.js version (18+)
- Verify all dependencies installed
- Check for TypeScript errors

### "Database connection failed"
- Verify DATABASE_URL format
- Check database is accessible
- SSL mode might be required

### "Telegram auth not working"
- Must use HTTPS in production
- Verify bot token is correct
- Check NEXT_PUBLIC_APP_URL is set

### "Certificates not generating"
- canvas package needs system libraries
- For Alpine Docker: `apk add cairo pango`
- Check server has enough memory

### "Slow performance"
- Enable Prisma connection pooling
- Use CDN for static assets
- Optimize database queries

---

## 📈 Scaling Considerations

### Database
- Use connection pooling (PgBouncer)
- Add read replicas for heavy read loads
- Index frequently queried fields

### Application
- Vercel: Scales automatically
- Railway: Upgrade plan for more resources
- VPS: Use PM2 cluster mode

### Caching
- Add Redis for session storage
- Cache leaderboard calculations
- Cache certificate images

---

## ✅ Post-Deployment Checklist

- [ ] App accessible via HTTPS
- [ ] Telegram bot menu button configured
- [ ] Authentication working
- [ ] All three slides have questions
- [ ] Test flow works end-to-end
- [ ] Certificates generate and download
- [ ] Leaderboard updates correctly
- [ ] Admin panel accessible
- [ ] Announcements send successfully
- [ ] Database backed up
- [ ] Monitoring/logging configured
- [ ] Error tracking set up

---

## 🎉 You're Live!

Your SESSIYA BOT is now deployed and ready for users!

### Next Steps:
1. Share bot link with test users
2. Monitor for any issues
3. Add more questions
4. Promote to target audience
5. Gather feedback
6. Iterate and improve

---

Need help? Check:
- README.md for features
- PROJECT_STRUCTURE.md for architecture
- scripts/setup.md for local development
