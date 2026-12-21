# ⚡ SESSIYA BOT - Quick Start Guide

Get up and running in 10 minutes!

## 📋 Prerequisites Checklist

Before you start, make sure you have:

- [ ] Node.js 18+ installed (`node --version`)
- [ ] npm or yarn package manager
- [ ] PostgreSQL database (local or cloud)
- [ ] Telegram account
- [ ] Code editor (VS Code recommended)

## 🚀 5-Minute Setup

### Step 1: Install Dependencies (1 min)

```bash
npm install
```

### Step 2: Create Telegram Bot (2 min)

1. Open Telegram
2. Find **@BotFather**
3. Send: `/newbot`
4. Name: `SESSIYA BOT`
5. Username: `sessiya_exam_bot` (or your choice, must end with 'bot')
6. **Copy the token** - you'll need it next!

### Step 3: Get Your Telegram ID (30 seconds)

1. Find **@userinfobot** in Telegram
2. Send: `/start`
3. **Copy your ID** - you'll need it for admin access!

### Step 4: Setup Database (1 min)

**Quick Option: Use Neon (Free)**

1. Go to: https://neon.tech
2. Sign up (GitHub login works)
3. Create new project: "SESSIYA BOT"
4. Copy connection string

**Alternative: Local PostgreSQL**

```bash
# Create database
createdb sessiya_bot

# Your connection string:
# postgresql://your_username:your_password@localhost:5432/sessiya_bot
```

### Step 5: Configure Environment (1 min)

Create `.env` file:

```bash
# Copy template
cp .env.example .env

# Edit .env with your favorite editor
nano .env
```

Fill in these values:

```env
DATABASE_URL="postgresql://[YOUR_DB_CONNECTION_STRING]"
TELEGRAM_BOT_TOKEN="[TOKEN_FROM_BOTFATHER]"
TELEGRAM_BOT_USERNAME="sessiya_exam_bot"
ADMIN_TELEGRAM_IDS="[YOUR_TELEGRAM_ID]"
NEXT_PUBLIC_APP_URL="http://localhost:3000"
```

### Step 6: Initialize Database (30 seconds)

```bash
# Push database schema
npm run db:push

# Add sample data
npm run db:seed
```

You should see:
```
✅ Database seeded successfully!
Slides created: 3
Sample questions created
```

### Step 7: Start Development Server (10 seconds)

```bash
npm run dev
```

App running at: **http://localhost:3000** 🎉

## 📱 Test Locally with Telegram

Your app is running locally, but Telegram needs HTTPS. Use **ngrok**:

### Setup ngrok (One-time)

```bash
# Install ngrok
npm install -g ngrok

# Or download from: https://ngrok.com/download
```

### Start Tunnel

```bash
# In a NEW terminal (keep npm run dev running in first terminal)
ngrok http 3000
```

You'll see:

```
Forwarding  https://abc123xyz.ngrok.io -> http://localhost:3000
```

**Copy the https URL!**

### Configure Telegram Bot

1. Go back to **@BotFather**
2. Send: `/mybots`
3. Select your bot
4. Choose: **Bot Settings**
5. Choose: **Menu Button**
6. Choose: **Edit Menu Button URL**
7. Send the ngrok URL: `https://abc123xyz.ngrok.io`
8. For button text, send: `Testni boshlash`

## ✅ Test Your App!

1. **Open your bot** in Telegram
2. **Click the menu button** (bottom left, next to text input)
3. Mini App should open!
4. You should see the homepage with your name
5. As admin, you'll see admin features

## 🎯 What to Test

### As User:
- ✅ Authentication works
- ✅ Homepage loads with your name
- ✅ Three slides are visible
- ✅ Click a slide → see instructions
- ✅ Start test → questions appear
- ✅ Timer counts down from 30
- ✅ Select answer → immediate feedback
- ✅ Complete test → see results
- ✅ Certificate generates
- ✅ View profile → see statistics

### As Admin:
- ✅ See admin dashboard
- ✅ View statistics
- ✅ Send announcement
- ✅ Add a question manually
- ✅ View users list

## 🐛 Troubleshooting

### "Cannot connect to database"
```bash
# Check DATABASE_URL in .env
# Try running:
npx prisma studio
# If this opens, database is working
```

### "Telegram WebApp not loading"
- Must open FROM Telegram (not browser directly)
- Use ngrok URL, not localhost
- Make sure ngrok is running

### "Invalid Telegram data"
```bash
# Check TELEGRAM_BOT_TOKEN in .env
# Restart server after changing .env:
# Press Ctrl+C then npm run dev again
```

### "Questions not showing"
```bash
# Re-run seed:
npm run db:seed

# Or add manually via admin panel
```

### Port 3000 already in use
```bash
# Kill the process:
# Windows:
netstat -ano | findstr :3000
taskkill /PID [PID_NUMBER] /F

# Mac/Linux:
lsof -ti:3000 | xargs kill -9

# Or use different port:
PORT=3001 npm run dev
```

## 📚 Next Steps

### 1. Add Real Questions

**Manual Method:**
1. Login as admin
2. Click "Savol qo'shish"
3. Enter question details
4. Add 4 options (A, B, C, D)
5. Select correct answer
6. Choose slide
7. Save

**Import Method (Coming Soon):**
- Prepare Excel/Word files
- Upload via admin panel
- Review and confirm

### 2. Add More Admins

Edit `.env`:
```env
ADMIN_TELEGRAM_IDS="123456789,987654321"
```

Restart server. Both IDs now have admin access!

### 3. Deploy to Production

See **DEPLOYMENT.md** for full guides.

**Quickest: Vercel (5 minutes)**

```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
vercel

# Follow prompts
# Add environment variables in dashboard
# Update bot URL in BotFather
```

### 4. Customize Branding

**Logo:**
- Replace placeholder in `components/Logo.tsx`
- Add your logo image to `public/`

**Colors:**
- Edit `tailwind.config.ts`
- Change primary colors
- Adjust gradients

**Text:**
- Edit page files for custom messages
- Modify certificate messages in `lib/utils.ts`

## 📖 Documentation

- **README.md** - Full feature overview
- **PROJECT_STRUCTURE.md** - Code architecture
- **DEPLOYMENT.md** - Production deployment
- **FEATURES_CHECKLIST.md** - Implementation status

## 🆘 Get Help

### Common Commands

```bash
# Install dependencies
npm install

# Start development
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Database commands
npm run db:push      # Update schema
npm run db:migrate   # Create migration
npm run db:seed      # Add sample data
npm run db:studio    # Open Prisma Studio

# Linting
npm run lint
```

### File Structure Quick Reference

```
app/
  ├── api/          # Backend APIs
  ├── home/         # Main page
  ├── test/         # Test interface
  ├── results/      # Results page
  ├── profile/      # User profile
  └── admin/        # Admin panel

components/
  └── ui/           # Reusable components

lib/
  ├── telegram.ts   # Telegram auth
  ├── certificate.ts # Cert generation
  └── utils.ts      # Helpers

prisma/
  └── schema.prisma # Database schema
```

## 🎉 You're Ready!

Your SESSIYA BOT is now:
- ✅ Running locally
- ✅ Connected to Telegram
- ✅ Ready for testing
- ✅ Ready for deployment

### Final Checklist

- [ ] App loads in Telegram
- [ ] Authentication works
- [ ] Can take a test
- [ ] Certificate generates
- [ ] Admin panel accessible
- [ ] Ready to add questions
- [ ] Ready to deploy

**Time to build something amazing! 🚀**

---

Questions? Check the other documentation files or review the code comments.
