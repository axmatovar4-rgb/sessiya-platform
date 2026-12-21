# ✅ SESSIYA BOT - Verification & Testing Guide

Use this guide to systematically verify that every feature works correctly.

## 🎯 Pre-Verification Checklist

Before testing features, ensure:

- [ ] Server is running (`npm run dev`)
- [ ] Database is connected and seeded
- [ ] ngrok is running (for local testing)
- [ ] Bot menu button is configured
- [ ] .env file is properly configured
- [ ] At least 2 test questions exist per slide

## 🔐 Authentication Testing

### Test 1.1: Telegram Authentication
**Steps:**
1. Open bot in Telegram
2. Click menu button
3. Mini App opens

**Expected:**
- ✅ App loads without errors
- ✅ Loading spinner appears
- ✅ No "Telegram SDK not loaded" error
- ✅ Redirects to home or admin page

**Pass Criteria:** Authentication completes in < 3 seconds

---

### Test 1.2: User Profile Creation
**Steps:**
1. Fresh Telegram account opens app
2. Check database for new user record

**Expected:**
- ✅ User record created in database
- ✅ Telegram ID stored correctly
- ✅ First name captured
- ✅ Last name (if available) captured
- ✅ Username (if available) captured

**Verify:** Run `npx prisma studio` and check Users table

---

### Test 1.3: Admin vs Regular User
**Steps:**
1. Login with admin Telegram ID
2. Login with non-admin Telegram ID

**Expected:**
- ✅ Admin sees admin dashboard option
- ✅ Admin can access `/admin` route
- ✅ Regular user sees only home page
- ✅ Regular user gets 403 on admin APIs

**Verify:** Try accessing `/admin` as regular user (should redirect)

---

## 🏠 Homepage Testing

### Test 2.1: Homepage Content
**Steps:**
1. Login as regular user
2. View homepage

**Expected:**
- ✅ SESSIYA BOT logo visible
- ✅ Personalized greeting shows user's name
- ✅ Three slide cards displayed
- ✅ Each slide shows question count
- ✅ Each slide has description
- ✅ Each slide has "Boshlash" button

**Visual Check:** Design matches futuristic purple theme

---

### Test 2.2: Question Count Accuracy
**Steps:**
1. Add 5 questions to Slide 1
2. Refresh homepage

**Expected:**
- ✅ Slide 1 shows "5 ta savol"
- ✅ Count updates dynamically from database
- ✅ No hardcoded numbers

**Verify:** Check database question count matches display

---

### Test 2.3: Latest Test Result
**Steps:**
1. Complete a test
2. Return to homepage

**Expected:**
- ✅ Latest test result card appears
- ✅ Shows slide name
- ✅ Shows percentage
- ✅ Shows correct answers
- ✅ Shows certificate icon

---

### Test 2.4: TOP-3 Leaderboard
**Steps:**
1. Have 3+ users complete tests
2. View homepage leaderboard

**Expected:**
- ✅ Exactly 3 users shown
- ✅ Gold badge for 1st place
- ✅ Silver badge for 2nd place
- ✅ Bronze badge for 3rd place
- ✅ Sorted by percentage then time
- ✅ Profile photos visible

---

## 📝 Test System Testing

### Test 3.1: Test Instructions
**Steps:**
1. Click on any slide
2. View instructions screen

**Expected:**
- ✅ Slide name displayed
- ✅ Question count shown
- ✅ Rules listed in Uzbek:
  - 30 seconds per question
  - 4 answer options
  - Immediate feedback
  - Exit warning
- ✅ "Testni boshlash" button present
- ✅ "Bekor qilish" button present

---

### Test 3.2: Test Start
**Steps:**
1. Click "Testni boshlash"
2. Wait for questions to load

**Expected:**
- ✅ Loading indicator appears
- ✅ Questions load within 2 seconds
- ✅ All questions from selected slide
- ✅ Questions are shuffled
- ✅ First question displays
- ✅ 4 options shown
- ✅ Timer starts at 30

**Verify:** Different order on each attempt

---

### Test 3.3: Question Display
**Steps:**
1. Start test
2. View first question

**Expected:**
- ✅ Question text clear and readable
- ✅ 4 answer options (A, B, C, D)
- ✅ Options are shuffled
- ✅ Timer visible and counting
- ✅ Progress bar shows question N/Total
- ✅ Percentage progress displayed

---

### Test 3.4: Timer Functionality
**Steps:**
1. Start test
2. Watch timer for 30 seconds
3. Don't select answer

**Expected:**
- ✅ Timer starts at 30
- ✅ Counts down every second
- ✅ Circular animation syncs with countdown
- ✅ Timer turns red at 10 seconds
- ✅ At 0 seconds, moves to next question
- ✅ Unanswered marked as incorrect

**Timing Check:** Timer should be accurate within 1 second

---

### Test 3.5: Answer Selection
**Steps:**
1. Start test
2. Click an answer option

**Expected:**
- ✅ Option highlights when clicked
- ✅ Cannot click other options after selection
- ✅ Timer stops
- ✅ Answer submits to server
- ✅ Feedback appears within 1 second

---

### Test 3.6: Immediate Feedback
**Steps:**
1. Select correct answer
2. View feedback

**Expected:**
- ✅ Green checkmark for correct
- ✅ Correct answer highlighted green
- ✅ "Keyingi savol" button appears
- ✅ No delay in feedback

**Repeat with wrong answer:**
- ✅ Red X for incorrect
- ✅ Selected answer highlighted red
- ✅ Correct answer highlighted green
- ✅ Both answers visible simultaneously

---

### Test 3.7: Exit Protection
**Steps:**
1. Start test
2. Switch to another app/tab
3. Return to Telegram

**Expected:**
- ✅ Alert message appears (Uzbek)
- ✅ Message: "Siz test oynasini tark etganingiz sabab test oynasidan chiqarildingiz"
- ✅ Test cancelled
- ✅ Redirected to home
- ✅ Cannot resume test
- ✅ Attempt marked CANCELLED in database

**Verify:** Check TestAttempt status in database

---

### Test 3.8: Test Completion
**Steps:**
1. Answer all questions
2. Click "Testni tugatish" after last question

**Expected:**
- ✅ Redirects to results page
- ✅ All answers submitted
- ✅ Score calculated
- ✅ Certificate generated
- ✅ Attempt marked COMPLETED

**Timing:** Should complete in < 2 seconds

---

## 📊 Results & Certificate Testing

### Test 4.1: Results Display
**Steps:**
1. Complete a test
2. View results page

**Expected:**
- ✅ Celebration animation/emoji
- ✅ Total questions count
- ✅ Correct answers count
- ✅ Incorrect answers count
- ✅ Unanswered count
- ✅ Percentage score (matches calculation)
- ✅ Time spent shown
- ✅ All numbers accurate

**Verify:** Manual calculation matches displayed score

---

### Test 4.2: Certificate Generation
**Steps:**
1. Complete test with different scores:
   - Score < 60% (RED)
   - Score 60-84% (BLUE)
   - Score ≥ 85% (GOLD)

**Expected:**
- ✅ Certificate type matches score
- ✅ Certificate appears on results page
- ✅ Unique certificate ID generated
- ✅ Certificate includes:
  - User name
  - Slide name
  - Score
  - Date
  - SESSIYA BOT logo

**Visual:** Certificate matches app design theme

---

### Test 4.3: Certificate Download
**Steps:**
1. Click "Yuklab olish" button
2. Certificate downloads

**Expected:**
- ✅ PNG file downloads
- ✅ File size reasonable (< 500KB)
- ✅ Image quality good
- ✅ All text readable
- ✅ Correct colors for certificate type

**Verify:** Open PNG and check all details

---

### Test 4.4: Certificate Messages
**Steps:**
1. Get each certificate type
2. Read the message

**Expected:**
- ✅ RED: "Hali oldinda imkoniyatlar ko'p! O'z ustingda yana ishlagin!"
- ✅ BLUE: Positive achievement message
- ✅ GOLD: Excellent achievement message
- ✅ Messages in correct Uzbek

---

## 👤 Profile & History Testing

### Test 5.1: Profile Display
**Steps:**
1. Click profile button
2. View profile page

**Expected:**
- ✅ Profile photo (or default avatar)
- ✅ Full name
- ✅ Username (if available)
- ✅ Telegram ID
- ✅ Registration date
- ✅ Statistics section with:
  - Total tests
  - Best result
  - Average percentage
  - Total certificates

---

### Test 5.2: Test History
**Steps:**
1. Complete 3 tests
2. View profile test history

**Expected:**
- ✅ All 3 tests listed
- ✅ Most recent first
- ✅ Each shows:
  - Slide name
  - Date
  - Percentage
  - Correct/incorrect counts
  - Time spent
  - Certificate earned
- ✅ Cannot reopen old tests

---

### Test 5.3: Statistics Accuracy
**Steps:**
1. Complete tests with scores: 90%, 70%, 50%
2. Check profile statistics

**Expected:**
- ✅ Total tests: 3
- ✅ Best result: 90%
- ✅ Average: 70%
- ✅ Calculations accurate

**Verify:** Manual calculation matches display

---

### Test 5.4: Certificates Collection
**Steps:**
1. Earn different certificate types
2. View certificates in profile

**Expected:**
- ✅ All certificates listed
- ✅ Sorted by date (newest first)
- ✅ Click opens certificate details
- ✅ Can download from profile

---

## 🏅 Leaderboard Testing

### Test 6.1: Ranking Logic
**Steps:**
1. Have users complete tests:
   - User A: 90% in 60s
   - User B: 90% in 45s
   - User C: 85% in 30s

**Expected:**
- ✅ User B ranks 1st (same % but faster)
- ✅ User A ranks 2nd
- ✅ User C ranks 3rd
- ✅ Ranking based on:
  1. Higher percentage
  2. Shorter time (tiebreaker)

---

### Test 6.2: TOP-3 Display
**Steps:**
1. View leaderboard with 5+ users

**Expected:**
- ✅ Only top 3 shown
- ✅ Each shows:
  - Rank badge (🥇🥈🥉)
  - Profile photo
  - Name
  - Score
  - Correct answers
- ✅ Beautiful card design
- ✅ Gold/Silver/Bronze styling

---

### Test 6.3: Cancelled Tests Excluded
**Steps:**
1. User cancels a test mid-way
2. Check leaderboard

**Expected:**
- ✅ Cancelled attempt not counted
- ✅ Only COMPLETED attempts rank
- ✅ User's best COMPLETED attempt shown

---

### Test 6.4: User Own Position
**Steps:**
1. Login as user ranked 5th
2. Check profile

**Expected:**
- ✅ Shows own position even if not in TOP-3
- ✅ Shows own best score
- ✅ Accurate ranking number

---

## 👨‍💼 Admin Panel Testing

### Test 7.1: Admin Access Control
**Steps:**
1. Try accessing `/admin` as:
   - Admin user
   - Regular user

**Expected:**
- ✅ Admin can access
- ✅ Regular user gets 403/redirected
- ✅ Admin badge visible for admin
- ✅ All admin APIs check auth

---

### Test 7.2: Admin Dashboard
**Steps:**
1. Login as admin
2. View admin dashboard

**Expected:**
- ✅ Total users count
- ✅ New users today
- ✅ Total tests count
- ✅ Tests today
- ✅ Average score
- ✅ Most active users (top 5)
- ✅ Most popular slide
- ✅ All statistics accurate

**Verify:** Compare dashboard numbers with database

---

### Test 7.3: User Management
**Steps:**
1. Go to users section
2. Search for a user

**Expected:**
- ✅ All users listed
- ✅ Pagination works
- ✅ Search by name works
- ✅ Search by username works
- ✅ Search by Telegram ID works
- ✅ Each user shows:
  - Profile info
  - Test count
  - Certificate count

---

### Test 7.4: Question Management - Add
**Steps:**
1. Click "Savol qo'shish"
2. Enter question details:
   - Question text
   - 4 options
   - Correct answer
   - Slide selection
3. Save

**Expected:**
- ✅ Form validation works
- ✅ All 4 options required
- ✅ Correct answer must be selected
- ✅ Slide must be chosen
- ✅ Question saves successfully
- ✅ Appears in question list
- ✅ Available in tests immediately

**Verify:** Take test with new question

---

### Test 7.5: Question Management - Edit
**Steps:**
1. Find existing question
2. Click edit
3. Modify text
4. Save

**Expected:**
- ✅ Form pre-fills with current values
- ✅ All fields editable
- ✅ Saves successfully
- ✅ Changes reflect immediately
- ✅ Existing test attempts unchanged

---

### Test 7.6: Question Management - Delete
**Steps:**
1. Select a question
2. Delete it
3. Confirm deletion

**Expected:**
- ✅ Confirmation dialog appears
- ✅ Question removed from database
- ✅ No longer appears in tests
- ✅ Existing test attempts unaffected

---

### Test 7.7: Announcements - Send
**Steps:**
1. Click "E'lon yuborish"
2. Type message: "Test announcement"
3. Click send

**Expected:**
- ✅ Preview shows before sending
- ✅ Confirmation required
- ✅ Sends to all users
- ✅ Shows sending progress
- ✅ Reports success/failure count
- ✅ Users receive Telegram message
- ✅ Respects blocked users

**Verify:** Check Telegram for received message

---

### Test 7.8: Two Admin Equality
**Steps:**
1. Login as Admin 1
2. Perform action (e.g., add question)
3. Login as Admin 2
4. Perform same action

**Expected:**
- ✅ Both admins see same dashboard
- ✅ Both can perform all actions
- ✅ No permission differences
- ✅ Equal access to all features

---

## 🔐 Security Testing

### Test 8.1: Telegram Data Validation
**Steps:**
1. Try accessing API with fake initData
2. Try accessing with expired initData

**Expected:**
- ✅ Fake data rejected (401)
- ✅ Expired data rejected (401)
- ✅ No authentication bypass possible

---

### Test 8.2: Admin API Protection
**Steps:**
1. As regular user, try:
   ```
   POST /api/admin/announcement
   GET /api/admin/stats
   ```

**Expected:**
- ✅ All requests return 403
- ✅ No admin data exposed
- ✅ No operations allowed

---

### Test 8.3: Score Manipulation
**Steps:**
1. Try modifying score in browser dev tools
2. Submit test

**Expected:**
- ✅ Server recalculates score
- ✅ Client score ignored
- ✅ Correct score saved
- ✅ No cheating possible

---

### Test 8.4: Answer Exposure
**Steps:**
1. Start test
2. Check network requests

**Expected:**
- ✅ Correct answer not in question API response
- ✅ Answer only revealed after submission
- ✅ Cannot predict correct answer

---

## 🎨 UX & Design Testing

### Test 9.1: Theme Consistency
**Steps:**
1. Navigate all pages
2. Check visual consistency

**Expected:**
- ✅ Same color scheme everywhere
- ✅ Purple gradients used consistently
- ✅ Glassmorphism effects on cards
- ✅ Neon glows on important elements
- ✅ Dark backgrounds throughout

---

### Test 9.2: Animations
**Steps:**
1. Navigate between pages
2. Interact with elements

**Expected:**
- ✅ Smooth page transitions
- ✅ Fade-in animations
- ✅ Button hover effects
- ✅ Loading spinners
- ✅ Timer countdown animation
- ✅ No janky or slow animations

**Performance:** Animations run at 60fps

---

### Test 9.3: Mobile Responsiveness
**Steps:**
1. Open on phone
2. Test all features

**Expected:**
- ✅ All text readable
- ✅ Buttons touch-friendly (min 44x44px)
- ✅ Cards stack properly
- ✅ Timer visible and clear
- ✅ Certificates readable
- ✅ No horizontal scroll

---

### Test 9.4: Loading States
**Steps:**
1. Slow down network (Dev Tools)
2. Navigate pages

**Expected:**
- ✅ Loading spinners appear
- ✅ Skeleton loaders (optional)
- ✅ No blank white screens
- ✅ Clear feedback user action registered

---

### Test 9.5: Error States
**Steps:**
1. Disconnect internet
2. Try operations

**Expected:**
- ✅ Error messages appear
- ✅ Messages in Uzbek
- ✅ Clear explanation of issue
- ✅ Suggestion to fix
- ✅ No crash or white screen

---

## 📱 Cross-Platform Testing

### Test 10.1: Telegram Android
- [ ] Authentication works
- [ ] All features functional
- [ ] Exit protection works
- [ ] Animations smooth
- [ ] Touch targets adequate

### Test 10.2: Telegram iOS
- [ ] Authentication works
- [ ] All features functional
- [ ] Exit protection works
- [ ] Animations smooth
- [ ] Touch targets adequate

### Test 10.3: Telegram Desktop
- [ ] Authentication works
- [ ] All features functional
- [ ] Mouse interactions work
- [ ] Keyboard navigation (optional)
- [ ] Larger screen layout good

### Test 10.4: Different Browsers
Test on:
- [ ] Chrome/Chromium
- [ ] Safari
- [ ] Firefox
- [ ] Edge

---

## 🚀 Performance Testing

### Test 11.1: Load Times
**Measure:**
- Homepage: < 2 seconds
- Test start: < 3 seconds
- Results page: < 2 seconds
- Certificate generation: < 3 seconds

**Tool:** Browser DevTools Network tab

---

### Test 11.2: Database Queries
**Check:**
- Query times in Prisma logs
- N+1 queries avoided
- Proper indexes used
- Connection pooling active

---

### Test 11.3: Bundle Size
**Check:**
```bash
npm run build
```

**Expected:**
- Total bundle < 500KB (gzipped)
- Code splitting working
- Lazy loading implemented

---

## ✅ Final Verification

### Critical Path Test
Perform this test from start to finish without issues:

1. [ ] Open bot in Telegram
2. [ ] Authenticate successfully
3. [ ] View homepage with all data
4. [ ] Start a test
5. [ ] Answer all questions with timer
6. [ ] Exit test mid-way (should cancel)
7. [ ] Start new test
8. [ ] Complete full test
9. [ ] View results
10. [ ] Download certificate
11. [ ] Check profile history
12. [ ] View leaderboard
13. [ ] (If admin) Access admin panel
14. [ ] (If admin) Send announcement
15. [ ] (If admin) Add question

**Pass Criteria:** All 15 steps complete without errors

---

## 📋 Verification Summary

After completing all tests above:

### Functionality: ___/50 tests passed
### Security: ___/4 tests passed
### UX/Design: ___/5 tests passed
### Performance: ___/3 tests passed
### Cross-Platform: ___/4 platforms tested

### Overall Status:
- [ ] ✅ PASS - Ready for production
- [ ] ⚠️ CONDITIONAL PASS - Minor issues, deploy with caution
- [ ] ❌ FAIL - Critical issues, do not deploy

---

## 🐛 Issue Tracking

Document any failures here:

| Test # | Issue Description | Severity | Status |
|--------|------------------|----------|--------|
| 3.7    | Exit detection sometimes delays | Low | Open |
| 4.3    | Certificate font on Windows | Low | Open |
|        |                  |          |        |

---

**Verification Date:** ________________
**Verified By:** ________________
**Environment:** ________________
**Version:** ________________

---

**Next Steps After Verification:**
1. Fix any critical issues
2. Re-test failed components
3. Document known limitations
4. Prepare for production deployment
5. Create backup plan
6. Set up monitoring
7. Deploy! 🚀
