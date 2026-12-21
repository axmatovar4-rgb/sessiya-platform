# Quick Setup Guide

Follow these steps to get SESSIYA BOT running:

## 1. Install Dependencies
```bash
npm install
```

## 2. Setup PostgreSQL Database

### Option A: Local PostgreSQL
```bash
# Install PostgreSQL (if not installed)
# macOS
brew install postgresql

# Ubuntu/Debian
sudo apt-get install postgresql

# Create database
createdb sessiya_bot
```

### Option B: Cloud PostgreSQL (Recommended)
Use a cloud provider like:
- **Neon** (https://neon.tech) - Free tier available
- **Supabase** (https://supabase.com) - Free tier available
- **Railway** (https://railway.app) - Free tier available

Get your connection string and use it in `.env`

## 3. Create Environment File

Copy `.env.example` to `.env`:
```bash
cp .env.example .env
```

Edit `.env` and fill in:
```env
DATABASE_URL="postgresql://user:password@host:5432/sessiya_bot"
TELEGRAM_BOT_TOKEN="get_from_botfather"
TELEGRAM_BOT_USERNAME="your_bot_name"
ADMIN_TELEGRAM_IDS="your_telegram_id,second_admin_id"
NEXT_PUBLIC_APP_URL="http://localhost:3000"
```

## 4. Get Telegram Bot Token

1. Open Telegram and find **@BotFather**
2. Send: `/newbot`
3. Choose a name: `SESSIYA BOT`
4. Choose a username: `sessiya_exam_bot` (must end with 'bot')
5. Copy the token and add to `.env`

## 5. Get Your Telegram ID

1. Open Telegram and find **@userinfobot**
2. Send: `/start`
3. Copy your ID number
4. Add to `.env` in `ADMIN_TELEGRAM_IDS`

## 6. Setup Database Schema

```bash
# Push schema to database
npm run db:push

# Seed initial data (3 slides + sample questions)
npm run db:seed
```

## 7. Start Development Server

```bash
npm run dev
```

App runs at: `http://localhost:3000`

## 8. Test Locally with Telegram

### Using ngrok:
```bash
# Install ngrok
npm install -g ngrok

# In one terminal: start Next.js
npm run dev

# In another terminal: create tunnel
ngrok http 3000

# Copy the https URL (e.g., https://abc123.ngrok.io)
```

### Configure Bot Menu Button:
1. Go to @BotFather
2. Send: `/mybots`
3. Select your bot
4. Choose: **Bot Settings** → **Menu Button**
5. Choose: **Edit Menu Button URL**
6. Send your ngrok URL: `https://abc123.ngrok.io`
7. Send button text: `Testni boshlash`

## 9. Test the App

1. Open your bot in Telegram
2. Tap the menu button (bottom left)
3. App should open and authenticate you
4. If you're an admin (ID in .env), you'll see admin dashboard
5. Regular users see the home page

## 10. Add Questions

### Method 1: Manual (Admin Panel)
1. Login as admin
2. Click "Savol qo'shish"
3. Fill in question details
4. Save

### Method 2: Import (Future Feature)
Prepare Excel/Word files with questions and import via admin panel.

## Common Issues

### "Telegram WebApp SDK not loaded"
- Must open app FROM Telegram (not direct browser)
- Use ngrok for local testing

### "Invalid Telegram data"
- Check TELEGRAM_BOT_TOKEN is correct
- Make sure to restart server after changing .env
- Clear browser cache

### "Database connection error"
- Verify PostgreSQL is running
- Check DATABASE_URL is correct
- Try: `npx prisma db push --force-reset` (WARNING: deletes data)

### Certificate generation fails
- canvas package needs system libraries
- Linux: `sudo apt-get install build-essential libcairo2-dev libpango1.0-dev libjpeg-dev libgif-dev librsvg2-dev`
- macOS: Usually works out of the box
- Windows: May need windows-build-tools

## Production Deployment

### Recommended: Vercel
```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
vercel

# Follow prompts
# Add environment variables in Vercel dashboard
# Update bot menu button URL to your Vercel URL
```

### Environment Variables for Production:
- DATABASE_URL
- TELEGRAM_BOT_TOKEN
- TELEGRAM_BOT_USERNAME
- ADMIN_TELEGRAM_IDS
- NEXT_PUBLIC_APP_URL

## Next Steps

1. ✅ Test authentication flow
2. ✅ Create all three slides' questions
3. ✅ Test the timer and exit protection
4. ✅ Complete a test and verify certificate generation
5. ✅ Test leaderboard with multiple users
6. ✅ Send a test announcement
7. ✅ Deploy to production

## Support

If you encounter issues:
1. Check this setup guide again
2. Review README.md
3. Check server logs in terminal
4. Verify all environment variables
5. Test with @BotFather that bot is working

---

Happy coding! 🚀
