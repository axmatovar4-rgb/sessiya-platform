# SESSIYA BOT - Telegram Mini App

Premium futuristic Latin language and medical terminology exam preparation platform built as a Telegram Mini App.

## 🌟 Features

### For Students
- ✅ **Telegram Authentication** - Seamless login via Telegram
- 📚 **Three Slide Categories** - Organized test sections
- ⏱️ **30-Second Timer** - Countdown for each question
- 🚫 **Exit Protection** - Test cancels if user leaves
- ✅ **Immediate Feedback** - See correct answers instantly
- 🏆 **Certificates** - RED, BLUE, and GOLD certificates based on score
- 📊 **Statistics** - Track your progress and history
- 🏅 **TOP-3 Leaderboard** - See top performers
- 👤 **Personal Profile** - View your achievements

### For Administrators
- 📊 **Dashboard** - Real-time statistics
- 👥 **User Management** - View and search users
- ❓ **Question Management** - Add, edit, delete questions
- 📁 **File Import** - Import from Excel/Word
- 📢 **Announcements** - Send messages to all users
- 🔐 **Two Admin System** - Equal permissions for 2 admins

## 🛠️ Technology Stack

- **Frontend**: Next.js 14, React, TypeScript
- **Styling**: Tailwind CSS, Framer Motion
- **Backend**: Next.js API Routes
- **Database**: PostgreSQL with Prisma ORM
- **Authentication**: Telegram WebApp SDK
- **Certificates**: Canvas for image generation
- **File Parsing**: xlsx, mammoth for Excel/Word

## 📋 Prerequisites

- Node.js 18+ installed
- PostgreSQL database
- Telegram Bot (created via @BotFather)
- npm or yarn package manager

## 🚀 Installation

### 1. Clone and Install

```bash
# Install dependencies
npm install
```

### 2. Database Setup

Create a PostgreSQL database:

```sql
CREATE DATABASE sessiya_bot;
```

### 3. Environment Configuration

Create a `.env` file:

```env
# Database
DATABASE_URL="postgresql://username:password@localhost:5432/sessiya_bot?schema=public"

# Telegram Bot
TELEGRAM_BOT_TOKEN="your_bot_token_from_botfather"
TELEGRAM_BOT_USERNAME="your_bot_username"

# Admin Telegram IDs (comma-separated)
ADMIN_TELEGRAM_IDS="123456789,987654321"

# App URL
NEXT_PUBLIC_APP_URL="https://your-app-url.com"
```

**How to get your Telegram Bot Token:**
1. Open Telegram and find @BotFather
2. Send `/newbot` command
3. Follow instructions to create your bot
4. Copy the bot token and paste in `.env`
5. Find your Telegram ID using @userinfobot

### 4. Database Migration

```bash
# Push schema to database
npm run db:push

# Or create migrations
npm run db:migrate

# Seed initial data
npm run db:seed
```

### 5. Add Question Source Files

Place your question source documents in a `data/` folder:
- `1-fayl-lotin-tili.docx` (Slide 1 questions)
- `2-fayl-variant-31.xlsx` (Slide 2 questions)
- `3-fayl-terminologiya.docx` (Slide 3 questions)

You'll need to import these via the admin panel after setup.

### 6. Run Development Server

```bash
npm run dev
```

The app will be available at `http://localhost:3000`

### 7. Configure Telegram Mini App

1. Go to @BotFather
2. Send `/mybots`
3. Select your bot
4. Choose "Bot Settings" → "Menu Button"
5. Set Menu Button URL to your app URL (or `https://your-domain.com` for production)

## 📱 Testing

### Local Testing with ngrok

For local development with Telegram:

```bash
# Install ngrok
npm install -g ngrok

# Start your dev server
npm run dev

# In another terminal, create tunnel
ngrok http 3000

# Use the https URL from ngrok in BotFather
```

### Production Deployment

Deploy to Vercel, Railway, or any Node.js hosting:

```bash
# Build for production
npm run build

# Start production server
npm start
```

## 👨‍💼 Admin Access

Two administrators are configured via environment variables:

1. Set `ADMIN_TELEGRAM_IDS` with two Telegram user IDs
2. When these users open the Mini App, they see the admin dashboard
3. Both admins have equal permissions

**Admin Features:**
- View platform statistics
- Manage users
- Add/edit/delete questions
- Import questions from files
- Send announcements to all users

## 📊 Database Schema

Key models:
- **User** - Telegram users
- **Admin** - Administrator users
- **Slide** - Test categories (3 slides)
- **Question** - Questions with 4 options
- **TestAttempt** - User test sessions
- **Certificate** - Generated certificates
- **Announcement** - Admin announcements

## 🎨 Design System

**Colors:**
- Deep black backgrounds (#0A0A0F, #13131A)
- Purple/violet accents (#8B5CF6, #7C3AED)
- Neon glows and gradients
- Glassmorphism effects

**Components:**
- Animated cards with hover effects
- Circular countdown timer
- Smooth transitions
- Loading skeletons
- Empty states

## 🔐 Security

- ✅ Server-side Telegram initData validation
- ✅ Admin authorization checks
- ✅ SQL injection protection via Prisma
- ✅ No sensitive data in frontend
- ✅ Proper error handling
- ✅ Rate limiting on announcements

## 📝 Adding Questions

### Manual Method (Admin Panel)
1. Login as admin
2. Go to "Savol qo'shish"
3. Enter question text, 4 options, and correct answer
4. Save

### Import Method (Admin Panel)
1. Prepare Excel or Word file with questions
2. Go to admin panel
3. Upload file
4. Preview and verify imported questions
5. Confirm to save

**Excel Format:**
```
Column A: Question Text
Column B: Option A
Column C: Option B
Column D: Option C
Column E: Option D
Column F: Correct Answer (A, B, C, or D)
```

## 🧪 Testing the App

1. **Authentication Test:**
   - Open Mini App from Telegram
   - Verify user profile is created
   - Check if admin sees admin dashboard

2. **Test Flow:**
   - Select a slide
   - Start test
   - Answer questions
   - Timer should countdown
   - Switching apps should cancel test
   - Complete test to see results

3. **Certificate Test:**
   - Complete a test
   - Verify certificate is generated
   - Download PNG certificate
   - Share to Telegram

4. **Leaderboard Test:**
   - Multiple users complete tests
   - TOP-3 should update correctly
   - Ranking by percentage and time

## 🐛 Troubleshooting

**"Bot token not configured"**
- Check `.env` file has `TELEGRAM_BOT_TOKEN`
- Restart dev server after adding .env

**"Invalid Telegram data"**
- Must open app through Telegram
- Use ngrok for local testing
- Check bot token is correct

**Database connection error**
- Verify PostgreSQL is running
- Check `DATABASE_URL` in `.env`
- Run `npm run db:push` to sync schema

**Certificate generation fails**
- canvas package requires system dependencies
- On Linux: `sudo apt-get install build-essential libcairo2-dev libpango1.0-dev libjpeg-dev libgif-dev librsvg2-dev`
- On macOS: Xcode command line tools should be enough
- On Windows: May require additional setup

## 📄 License

This project is built for SESSIYA BOT platform.

## 🤝 Support

For issues and questions:
- Check the documentation above
- Review the code comments
- Test API endpoints with the browser network tab
- Check server logs for errors

## 🎯 Next Steps

1. Upload your question source files
2. Import questions via admin panel
3. Test all three slides
4. Verify certificates generate correctly
5. Test with real Telegram users
6. Monitor statistics dashboard

---

Built with ❤️ using Next.js, TypeScript, and Telegram Mini Apps
