# 📋 SESSIYA BOT - Installation Checklist

Complete this checklist step by step to ensure proper installation.

## ✅ Pre-Installation (Before You Start)

### System Requirements
- [ ] Node.js 18+ installed (`node --version`)
- [ ] npm 9+ installed (`npm --version`)
- [ ] PostgreSQL 15+ installed OR cloud database ready
- [ ] Git installed (`git --version`)
- [ ] Code editor installed (VS Code recommended)
- [ ] Telegram app installed on phone or desktop

### Account Requirements
- [ ] Telegram account created
- [ ] GitHub account (optional, for version control)
- [ ] Cloud database account (Neon/Supabase) OR local PostgreSQL running

## 📥 Installation Steps

### Step 1: Get the Code
- [ ] Clone or download the project
- [ ] Navigate to project folder: `cd sessiya-bot`
- [ ] Verify files exist: `ls` or `dir`

### Step 2: Install Dependencies
- [ ] Run: `npm install`
- [ ] Wait for all packages to download
- [ ] No error messages appear
- [ ] node_modules folder created

### Step 3: Create Telegram Bot
- [ ] Open Telegram
- [ ] Find @BotFather
- [ ] Send: `/newbot`
- [ ] Choose name: "SESSIYA BOT" (or your choice)
- [ ] Choose username: ends with "bot"
- [ ] Copy bot token (looks like: `123456789:ABCdefGHIjklMNOpqrsTUVwxyz`)
- [ ] Save token somewhere safe

### Step 4: Get Admin Telegram ID
- [ ] Open Telegram
- [ ] Find @userinfobot
- [ ] Send: `/start`
- [ ] Copy your ID (looks like: `123456789`)
- [ ] If you have 2 admins, get second ID too

### Step 5: Setup Database

#### Option A: Cloud Database (Recommended)
**Using Neon:**
- [ ] Go to https://neon.tech
- [ ] Sign up / log in
- [ ] Click "Create Project"
- [ ] Name: "SESSIYA BOT"
- [ ] Copy connection string (starts with `postgresql://`)
- [ ] Save connection string

**Using Supabase:**
- [ ] Go to https://supabase.com
- [ ] Sign up / log in
- [ ] Create new project
- [ ] Go to Settings → Database
- [ ] Copy connection string (use pooler URL)
- [ ] Save connection string

#### Option B: Local PostgreSQL
- [ ] PostgreSQL service running
- [ ] Run: `createdb sessiya_bot`
- [ ] Connection string: `postgresql://username:password@localhost:5432/sessiya_bot`
- [ ] Test connection: `psql sessiya_bot`

### Step 6: Create Environment File
- [ ] Copy template: `cp .env.example .env`
- [ ] Open `.env` in editor
- [ ] Fill in ALL values:
  - [ ] `DATABASE_URL` = your database connection string
  - [ ] `TELEGRAM_BOT_TOKEN` = token from BotFather
  - [ ] `TELEGRAM_BOT_USERNAME` = your bot's username
  - [ ] `ADMIN_TELEGRAM_IDS` = your Telegram ID(s), comma-separated
  - [ ] `NEXT_PUBLIC_APP_URL` = `http://localhost:3000` (for now)
- [ ] Save file
- [ ] Verify no typos or extra spaces

### Step 7: Initialize Database
- [ ] Run: `npm run db:push`
- [ ] Wait for "Done" message
- [ ] No errors appear
- [ ] Run: `npm run db:seed`
- [ ] See: "✅ Database seeded successfully!"
- [ ] "Slides created: 3" appears
- [ ] "Sample questions created" appears

### Step 8: Start Development Server
- [ ] Run: `npm run dev`
- [ ] Wait for server to start
- [ ] See: "Ready in Xms" or "Compiled"
- [ ] Open browser to: http://localhost:3000
- [ ] Page loads (might show auth error - that's ok)

### Step 9: Setup ngrok for Testing
- [ ] Install ngrok: `npm install -g ngrok`
- [ ] In NEW terminal: `ngrok http 3000`
- [ ] Copy HTTPS URL (e.g., `https://abc123.ngrok.io`)
- [ ] Keep this terminal open

### Step 10: Configure Bot in Telegram
- [ ] Go to @BotFather
- [ ] Send: `/mybots`
- [ ] Select your bot
- [ ] Choose: "Bot Settings"
- [ ] Choose: "Menu Button"
- [ ] Choose: "Edit Menu Button URL"
- [ ] Send ngrok URL: `https://abc123.ngrok.io`
- [ ] Send button text: `Testni boshlash`
- [ ] Confirmation received

## 🧪 Testing Installation

### Test 1: Bot Access
- [ ] Find your bot in Telegram
- [ ] Open chat with bot
- [ ] Send: `/start`
- [ ] Menu button appears (bottom left)

### Test 2: Mini App Opens
- [ ] Click menu button
- [ ] Mini App window opens
- [ ] No "Telegram SDK not loaded" error
- [ ] Loading spinner appears

### Test 3: Authentication
- [ ] Loading completes
- [ ] Homepage appears
- [ ] Your name shows in greeting
- [ ] Three slide cards visible

### Test 4: Admin Access (If Admin)
- [ ] Admin badge visible (top right)
- [ ] Can access admin dashboard
- [ ] Statistics show (even if zeros)

### Test 5: Take a Test
- [ ] Click on "1-SLAYD"
- [ ] Instructions screen appears
- [ ] Click "Testni boshlash"
- [ ] Questions appear
- [ ] Timer counts down from 30
- [ ] Can select an answer
- [ ] Feedback shows (correct/incorrect)

### Test 6: Complete Test
- [ ] Answer all questions
- [ ] Results page appears
- [ ] Score calculated correctly
- [ ] Certificate appears
- [ ] Can download certificate

### Test 7: Profile
- [ ] Click profile button
- [ ] Profile page loads
- [ ] Statistics show
- [ ] Recent test appears in history

### Test 8: Leaderboard
- [ ] Go to homepage
- [ ] Scroll to leaderboard section
- [ ] Your result appears (after completing test)

### Test 9: Admin Panel (If Admin)
- [ ] Go to admin dashboard
- [ ] Statistics show
- [ ] Can click "E'lon yuborish"
- [ ] Modal opens
- [ ] Can type message
- [ ] Can click send (don't send yet if testing)

## 🐛 Common Issues & Fixes

### "npm install fails"
- [ ] Delete node_modules: `rm -rf node_modules`
- [ ] Delete package-lock.json: `rm package-lock.json`
- [ ] Run: `npm install` again
- [ ] Check Node.js version is 18+

### "Database connection fails"
- [ ] Check DATABASE_URL in .env has no spaces
- [ ] Check database is running (if local)
- [ ] Try: `npx prisma studio` - if opens, DB works
- [ ] Check SSL mode if cloud: add `?sslmode=require`

### "Telegram auth fails"
- [ ] Must open FROM Telegram, not browser
- [ ] Check TELEGRAM_BOT_TOKEN is correct
- [ ] Restart dev server: Ctrl+C, then `npm run dev`
- [ ] Clear browser cache
- [ ] Try new ngrok URL

### "Questions don't show"
- [ ] Run: `npm run db:seed` again
- [ ] Check database has data: `npx prisma studio`
- [ ] Look at Question table

### "Port 3000 in use"
**Windows:**
```bash
netstat -ano | findstr :3000
taskkill /PID [number] /F
```

**Mac/Linux:**
```bash
lsof -ti:3000 | xargs kill -9
```

Or use different port:
```bash
PORT=3001 npm run dev
```

### "Certificate generation fails"
**Linux:**
```bash
sudo apt-get install build-essential libcairo2-dev libpango1.0-dev libjpeg-dev libgif-dev librsvg2-dev
npm install canvas --build-from-source
```

**Mac:**
- Install Xcode Command Line Tools
- canvas should work

**Windows:**
- Install windows-build-tools
- Or use WSL2

## ✅ Post-Installation

### Verify Everything Works
- [ ] Authentication ✓
- [ ] Homepage loads ✓
- [ ] Can start test ✓
- [ ] Timer works ✓
- [ ] Can answer questions ✓
- [ ] Can complete test ✓
- [ ] Certificate generates ✓
- [ ] Profile shows ✓
- [ ] Admin panel (if admin) ✓

### Add Real Questions
- [ ] Login as admin
- [ ] Go to "Savol qo'shish"
- [ ] Add at least 10 questions per slide
- [ ] Test with real questions

### Prepare for Production
- [ ] Choose hosting platform (Vercel/Railway/VPS)
- [ ] Read DEPLOYMENT.md
- [ ] Prepare production database
- [ ] Update environment variables
- [ ] Test deployment plan

## 🎉 Installation Complete!

If all checkboxes above are checked, your installation is successful!

### Next Steps:
1. **Add more questions** via admin panel
2. **Invite test users** to try the app
3. **Gather feedback** on functionality
4. **Plan deployment** to production
5. **Read DEPLOYMENT.md** when ready

### Quick Reference

**Start Development:**
```bash
npm run dev
```

**Start ngrok:**
```bash
ngrok http 3000
```

**Database Commands:**
```bash
npm run db:push      # Update schema
npm run db:seed      # Add sample data
npx prisma studio    # Visual database editor
```

**Restart Everything:**
1. Ctrl+C in terminal (stops server)
2. Ctrl+C in ngrok terminal (stops tunnel)
3. `npm run dev` (restart server)
4. `ngrok http 3000` (restart tunnel)
5. Update bot URL in BotFather if ngrok URL changed

---

## 📞 Need Help?

If you're stuck:

1. ✅ Check this checklist again
2. ✅ Read QUICK_START.md
3. ✅ Check README.md troubleshooting
4. ✅ Review terminal error messages
5. ✅ Verify all environment variables
6. ✅ Check database connection
7. ✅ Restart server and ngrok

**Most Common Issue:** Telegram bot token or database URL not configured correctly in `.env`

**Second Most Common:** Trying to open in browser instead of through Telegram

---

**Congratulations on setting up SESSIYA BOT! 🎉**
