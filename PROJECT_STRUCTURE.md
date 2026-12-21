# SESSIYA BOT - Project Structure

## 📁 Directory Overview

```
sessiya-bot/
├── app/                          # Next.js 14 App Router
│   ├── api/                      # Backend API Routes
│   │   ├── auth/
│   │   │   └── validate/         # Telegram authentication
│   │   ├── admin/
│   │   │   ├── announcement/     # Send announcements
│   │   │   ├── questions/        # Question CRUD
│   │   │   ├── stats/            # Admin statistics
│   │   │   └── users/            # User management
│   │   ├── certificate/
│   │   │   └── [id]/             # Certificate generation
│   │   ├── leaderboard/          # TOP-3 leaderboard
│   │   ├── slides/               # Get all slides
│   │   ├── test/
│   │   │   ├── start/            # Start new test
│   │   │   ├── answer/           # Submit answer
│   │   │   ├── complete/         # Complete test
│   │   │   ├── cancel/           # Cancel test
│   │   │   └── results/[id]/    # Get test results
│   │   └── user/
│   │       └── profile/          # User profile & history
│   ├── admin/                    # Admin dashboard pages
│   │   └── page.tsx
│   ├── home/                     # Main homepage
│   │   └── page.tsx
│   ├── profile/                  # User profile
│   │   └── page.tsx
│   ├── results/[attemptId]/      # Test results
│   │   └── page.tsx
│   ├── test/[slideId]/           # Test interface
│   │   └── page.tsx
│   ├── layout.tsx                # Root layout
│   ├── page.tsx                  # Auth entry point
│   └── globals.css               # Global styles
├── components/                   # React components
│   ├── ui/
│   │   ├── Button.tsx            # Reusable button
│   │   ├── Card.tsx              # Glassmorphism card
│   │   ├── LoadingSpinner.tsx   # Loading indicator
│   │   └── Modal.tsx             # Modal dialog
│   └── Logo.tsx                  # Brand logo
├── lib/                          # Utility functions
│   ├── certificate.ts            # Certificate generation
│   ├── prisma.ts                 # Prisma client
│   ├── telegram.ts               # Telegram utilities
│   └── utils.ts                  # Helper functions
├── prisma/
│   ├── schema.prisma             # Database schema
│   └── seed.ts                   # Seed data
├── scripts/
│   └── setup.md                  # Setup instructions
├── .env.example                  # Environment template
├── .gitignore
├── next.config.js
├── package.json
├── postcss.config.js
├── README.md                     # Main documentation
├── tailwind.config.ts            # Tailwind configuration
└── tsconfig.json                 # TypeScript config
```

## 🗄️ Database Schema

### Models

**User**
- Telegram authentication data
- Profile information
- Relationships: testAttempts, certificates

**Admin**
- Administrator identification
- Based on Telegram IDs

**Slide**
- Three test categories (1-SLAYD, 2-SLAYD, 3-SLAYD)
- Questions grouped by slide

**Question**
- Question text
- Correct answer
- Relationships: options, slide, userAnswers

**QuestionOption**
- Four options (A, B, C, D)
- Option text
- Belongs to question

**TestAttempt**
- User test session
- Status: IN_PROGRESS, COMPLETED, CANCELLED
- Results and timing
- Relationships: user, slide, userAnswers, certificate

**UserAnswer**
- Individual question answer
- Selected answer and correctness
- Time spent per question

**Certificate**
- Type: RED, BLUE, GOLD
- Generated after test completion
- Unique certificate ID

**Announcement**
- Admin messages
- Sent via Telegram Bot API
- Recipient count tracking

## 🔄 Data Flow

### Authentication Flow
```
1. User opens Mini App
2. Telegram WebApp SDK provides initData
3. POST /api/auth/validate
4. Server validates initData with HMAC-SHA256
5. User record created/updated
6. User data stored in sessionStorage
7. Redirect to /home or /admin
```

### Test Flow
```
1. User selects slide
2. POST /api/test/start
   - Create TestAttempt (IN_PROGRESS)
   - Create UserAnswer records
   - Return shuffled questions
3. For each question:
   - 30-second timer starts
   - POST /api/test/answer on selection
   - Immediate feedback shown
4. POST /api/test/complete
   - Calculate final results
   - Generate certificate
   - Return results data
5. Navigate to /results/[attemptId]
```

### Exit Protection
```
1. Test starts
2. Listen to:
   - document.visibilitychange (browser)
   - Telegram.WebApp.onEvent('viewportChanged')
3. If user leaves:
   - POST /api/test/cancel
   - Set status to CANCELLED
   - Redirect to /home with message
```

### Certificate Generation
```
1. Test completed
2. Calculate percentage
3. Determine type (RED<60%, BLUE 60-84%, GOLD≥85%)
4. Generate unique ID
5. Create Certificate record
6. GET /api/certificate/[id]
   - Use canvas to draw PNG
   - Return image buffer
```

### Leaderboard Calculation
```
1. Get all COMPLETED attempts
2. Group by user
3. Find best performance per user:
   - Highest percentage
   - If tied, shortest time
4. Sort and return TOP-3
```

## 🎨 Design System

### Color Palette
```css
--dark-bg: #0A0A0F
--dark-card: #13131A
--dark-border: #1F1F2E
--primary: #8B5CF6
--primary-dark: #7C3AED
--primary-light: #A78BFA
--neon-purple: #C084FC
--neon-violet: #A78BFA
--neon-pink: #E879F9
```

### Component Patterns

**Glassmorphism Card**
```tsx
<div className="glass rounded-2xl p-6">
  {/* content */}
</div>
```

**Neon Button**
```tsx
<Button variant="primary" size="md">
  {/* text */}
</Button>
```

**Gradient Text**
```tsx
<h1 className="gradient-text">
  SESSIYA BOT
</h1>
```

## 🔐 Security Measures

### Authentication
- ✅ HMAC-SHA256 validation of Telegram initData
- ✅ 24-hour data freshness check
- ✅ Server-side only validation
- ✅ No token storage in frontend

### Authorization
- ✅ Admin checks on every admin API call
- ✅ User ID validation for data access
- ✅ Telegram ID header verification

### Data Protection
- ✅ Prisma parameterized queries (SQL injection safe)
- ✅ Input validation on all API routes
- ✅ No sensitive data in frontend responses
- ✅ Proper error handling without data leaks

### Test Integrity
- ✅ Server-side answer validation
- ✅ Server-side score calculation
- ✅ Attempt status validation
- ✅ No client-side answer exposure

## 📱 Pages & Routes

### Public Routes
- `/` - Authentication entry
- `/home` - Main dashboard
- `/test/[slideId]` - Test interface
- `/results/[attemptId]` - Test results
- `/profile` - User profile

### Admin Routes
- `/admin` - Admin dashboard
- `/admin/users` - User management (future)
- `/admin/questions` - Question management (future)

### API Routes
All documented in `/app/api/` structure above

## 🚀 Deployment Checklist

### Pre-deployment
- [ ] Database created and migrated
- [ ] Environment variables configured
- [ ] Bot token obtained
- [ ] Admin IDs configured
- [ ] Questions imported
- [ ] Test all flows locally

### Deployment
- [ ] Deploy to hosting (Vercel/Railway)
- [ ] Add production environment variables
- [ ] Update NEXT_PUBLIC_APP_URL
- [ ] Configure bot menu button URL
- [ ] Test production authentication

### Post-deployment
- [ ] Test with real Telegram users
- [ ] Verify certificates generate
- [ ] Check leaderboard updates
- [ ] Test admin features
- [ ] Monitor error logs

## 🧪 Testing Guide

### Manual Testing

**Authentication**
1. Open bot in Telegram
2. Click menu button
3. Verify profile loads
4. Check admin access (if admin)

**Test Flow**
1. Select slide
2. Read instructions
3. Start test
4. Answer questions
5. Watch timer countdown
6. Leave app (should cancel)
7. Complete full test
8. Verify results
9. Download certificate

**Admin Features**
1. Login as admin
2. View statistics
3. Send announcement
4. Add question manually
5. View users list

### API Testing

Use tools like Postman or curl:

```bash
# Test auth (requires real Telegram initData)
curl -X POST http://localhost:3000/api/auth/validate \
  -H "Content-Type: application/json" \
  -d '{"initData":"..."}'

# Get slides
curl http://localhost:3000/api/slides

# Get leaderboard
curl http://localhost:3000/api/leaderboard
```

## 📊 Performance Considerations

- **Database Indexing**: Key fields indexed (telegramId, attemptId, etc.)
- **Image Generation**: Cached certificates possible (future)
- **Query Optimization**: Prisma includes/selects optimized
- **Rate Limiting**: Announcement sending has delays
- **Bundle Size**: Code splitting via Next.js

## 🔄 Future Enhancements

- [ ] Certificate verification via QR code
- [ ] Detailed analytics dashboard
- [ ] Question categories and tags
- [ ] Practice mode (untimed)
- [ ] Explanation text for answers
- [ ] User achievements and badges
- [ ] Social sharing improvements
- [ ] Multi-language support
- [ ] Mobile app versions
- [ ] Advanced admin tools

---

This structure ensures:
- ✅ Separation of concerns
- ✅ Scalable architecture
- ✅ Maintainable codebase
- ✅ Security best practices
- ✅ Performance optimization
- ✅ Easy deployment
