# Testing Guide for Bing X Platform

This guide provides comprehensive testing instructions for the Bing X investment platform deployment.

## Prerequisites

- Backend deployed on Railway with database initialized
- Frontend deployed on Vercel
- Both URLs accessible
- Browser with developer tools (Chrome/Firefox recommended)

## Testing URLs

**Frontend:** `https://your-frontend.vercel.app`  
**Backend:** `https://your-backend.railway.app`

## 1. Backend API Testing

### Health Check

```bash
curl https://your-backend.railway.app/health
```

**Expected Response:**
```json
{"status":"ok"}
```

### User Registration

```bash
curl -X POST https://your-backend.railway.app/auth/signup \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "password123",
    "name": "Test User"
  }'
```

**Expected Response:**
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": 1,
    "email": "test@example.com",
    "name": "Test User",
    "referralCode": "ABC12345",
    "usdtTonAddress": null,
    "createdAt": "2024-01-01T00:00:00.000Z"
  }
}
```

### User Login

```bash
curl -X POST https://your-backend.railway.app/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "password123"
  }'
```

**Expected Response:** Same as signup response

### Get Deposit Address (Requires Auth)

```bash
curl https://your-backend.railway.app/wallet/deposit-address \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

**Expected Response:**
```json
{
  "address": "UQAaBcDeFgHiJkLmNoPqRsTuVwXyZ123456789AbCdEfGhIjK",
  "network": "TON",
  "currency": "USDT"
}
```

### Submit Deposit (Requires Auth)

```bash
curl -X POST https://your-backend.railway.app/deposits \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -H "Content-Type: application/json" \
  -d '{
    "txid": "TEST_TRANSACTION_ID_123",
    "amount": 100.50
  }'
```

**Expected Response:**
```json
{
  "message": "Deposit request submitted.",
  "deposit": {
    "id": 1,
    "txid": "TEST_TRANSACTION_ID_123",
    "status": "Pending",
    "submittedAt": "2024-01-01T00:00:00.000Z"
  }
}
```

### Submit Withdrawal (Requires Auth)

```bash
curl -X POST https://your-backend.railway.app/withdrawals \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -H "Content-Type: application/json" \
  -d '{
    "amount": 50.00,
    "usdtTonAddress": "UQTestWalletAddress123"
  }'
```

**Expected Response:**
```json
{
  "message": "Withdrawal request submitted.",
  "withdrawal": {
    "id": 1,
    "amount": "50.00",
    "status": "Pending",
    "submittedAt": "2024-01-01T00:00:00.000Z"
  }
}
```

### Get Referral Link (Requires Auth)

```bash
curl https://your-backend.railway.app/referral-link \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

**Expected Response:**
```json
{
  "referralCode": "ABC12345",
  "referralLink": "https://bingx.vercel.app/?ref=ABC12345"
}
```

## 2. Frontend Testing

### Test 1: Login Gate (Unauthenticated Access)

**Steps:**
1. Open browser in incognito/private mode
2. Navigate to `https://your-frontend.vercel.app/dashboard`
3. Should automatically redirect to login page
4. Try accessing other protected routes: `/deposit`, `/withdraw`, `/referral`

**Expected:** All protected routes redirect to login

### Test 2: User Registration

**Steps:**
1. Navigate to login page
2. Click "Sign Up" to switch to registration
3. Enter:
   - Name: Test User
   - Email: test@example.com
   - Password: password123
4. Click "Sign Up"

**Expected:**
- ✅ Form submits without errors
- ✅ Automatically logged in
- ✅ Redirected to dashboard
- ✅ User name displayed in UI

### Test 3: User Login

**Steps:**
1. Logout from dashboard
2. Navigate to login page
3. Enter credentials:
   - Email: test@example.com
   - Password: password123
4. Click "Sign In"

**Expected:**
- ✅ Successfully logs in
- ✅ Redirected to dashboard
- ✅ User info displayed

### Test 4: Dashboard

**Steps:**
1. Log in and navigate to dashboard
2. Check all elements visible

**Expected:**
- ✅ User name/email displayed
- ✅ Navigation menu works
- ✅ No balance amounts shown
- ✅ All links functional
- ✅ No console errors

### Test 5: Deposit Page

**Steps:**
1. Navigate to Deposit page from dashboard
2. Verify USDT wallet address is displayed
3. Copy the address
4. Enter test data:
   - Amount: 25
   - TXID: TEST_TX_12345
5. Submit deposit

**Expected:**
- ✅ Wallet address loads correctly
- ✅ Copy button works
- ✅ Form accepts valid input
- ✅ Shows "Pending" status after submission
- ✅ No balance displayed
- ✅ Amount must be >= 10 USDT

### Test 6: Withdrawal Page

**Steps:**
1. Navigate to Withdrawal page
2. Test minimum validation:
   - Enter amount: 15 (below minimum)
   - Should show error
3. Test valid withdrawal:
   - Amount: 50
   - Wallet: UQTestAddress123
4. Submit

**Expected:**
- ✅ Shows error for amount < $20
- ✅ Accepts valid amount >= $20
- ✅ Shows "Pending" status after submission
- ✅ No balance information displayed

### Test 7: Referral Page

**Steps:**
1. Navigate to Referral page
2. Check referral link displayed
3. Copy referral link
4. Check statistics displayed

**Expected:**
- ✅ Referral link is shown
- ✅ Copy button works
- ✅ Share button works (on mobile)
- ✅ Referral count shows (may be 0)
- ✅ No balance/reward amounts shown
- ✅ History table displays (or empty state)

### Test 8: Profile/Settings

**Steps:**
1. Navigate to Profile page (if exists)
2. Update USDT TON address
3. Save changes

**Expected:**
- ✅ Profile loads
- ✅ Can update wallet address
- ✅ Changes saved successfully
- ✅ No balance information

### Test 9: Logout

**Steps:**
1. Click logout button
2. Verify logged out
3. Try to access dashboard

**Expected:**
- ✅ Successfully logs out
- ✅ Redirected to login page
- ✅ Cannot access protected routes
- ✅ Token cleared from storage

## 3. Mobile Testing

Test on actual mobile devices or browser dev tools mobile emulation.

**Devices to test:**
- iPhone (Safari)
- Android (Chrome)
- Tablet

**Test points:**
- ✅ Responsive layout
- ✅ All buttons reachable
- ✅ Forms usable
- ✅ Navigation works
- ✅ No horizontal scroll
- ✅ Text readable without zoom

## 4. Cross-Browser Testing

Test on multiple browsers:
- ✅ Chrome/Chromium
- ✅ Firefox
- ✅ Safari (macOS/iOS)
- ✅ Edge

## 5. Security Testing

### Test 1: Token Expiration

**Steps:**
1. Login and note token in localStorage
2. Manually expire/delete token
3. Try to access protected route

**Expected:** Redirects to login

### Test 2: SQL Injection Prevention

**Steps:**
Try malicious inputs in login:
- Email: `test@test.com' OR '1'='1`
- Password: `anything`

**Expected:** Fails gracefully, no SQL error

### Test 3: XSS Prevention

**Steps:**
Try XSS in name field:
- Name: `<script>alert('XSS')</script>`

**Expected:** Sanitized/escaped, no script execution

### Test 4: HTTPS

**Steps:**
Check URL bar shows lock icon

**Expected:** All traffic over HTTPS

## 6. Performance Testing

### Frontend Load Time

**Steps:**
1. Open browser DevTools → Network
2. Clear cache
3. Load frontend URL
4. Check load time

**Expected:** < 3 seconds

### API Response Time

**Steps:**
1. Test API endpoints with curl and time command
```bash
time curl https://your-backend.railway.app/health
```

**Expected:** < 500ms response time

## 7. Error Handling

### Test 1: Network Error

**Steps:**
1. Open DevTools → Network
2. Set throttling to "Offline"
3. Try to submit form

**Expected:** User-friendly error message

### Test 2: Invalid Login

**Steps:**
Try login with wrong credentials

**Expected:** "Invalid credentials" error shown

### Test 3: Duplicate Email

**Steps:**
Try signup with existing email

**Expected:** "Email already registered" error

### Test 4: Database Connection

If database is down:

**Expected:** Graceful error, not app crash

## 8. Data Validation

### Deposit Validation

- ✅ Negative amounts rejected
- ✅ Zero amounts rejected
- ✅ Non-numeric amounts rejected
- ✅ Empty TXID rejected
- ✅ Duplicate TXID rejected

### Withdrawal Validation

- ✅ Amount < $20 rejected
- ✅ Empty wallet address rejected
- ✅ Invalid wallet format shows warning

### Email Validation

- ✅ Invalid email format rejected
- ✅ Email normalized (lowercase)

## 9. Integration Testing

### Full User Journey

**Steps:**
1. Sign up new user
2. Login
3. View dashboard
4. Submit deposit
5. Check referral link
6. Submit withdrawal
7. Logout

**Expected:** All steps complete without errors

## 10. Monitoring & Logs

### Check Railway Logs

```bash
# If using Railway CLI
railway logs
```

**Look for:**
- ✅ No error messages
- ✅ Successful database connections
- ✅ API requests logged
- ✅ No memory leaks

### Check Vercel Logs

Via Vercel dashboard:
- ✅ No build errors
- ✅ No runtime errors
- ✅ Successful deployments

## Test Reporting Template

```
Test Date: _____________
Tester: _____________
Environment: Production / Staging

| Test Case | Status | Notes |
|-----------|--------|-------|
| Backend Health Check | ✅/❌ | |
| User Registration | ✅/❌ | |
| User Login | ✅/❌ | |
| Login Gate | ✅/❌ | |
| Dashboard Load | ✅/❌ | |
| Deposit Submission | ✅/❌ | |
| Withdrawal Submission | ✅/❌ | |
| Referral Page | ✅/❌ | |
| Mobile Responsive | ✅/❌ | |
| Cross-Browser | ✅/❌ | |
| Security Tests | ✅/❌ | |
| Performance | ✅/❌ | |

Issues Found:
1. 
2.
3.

Overall Status: PASS / FAIL
```

## Automated Testing (Future)

Consider adding:
- Jest/Vitest for unit tests
- Cypress/Playwright for E2E tests
- Postman collections for API tests
- k6 or Artillery for load testing

## Support & Debugging

### Common Issues

**Issue:** API calls fail with CORS error  
**Fix:** Check backend CORS configuration and frontend API URL

**Issue:** Login doesn't work  
**Fix:** Check JWT_SECRET is set in backend, verify token storage

**Issue:** Database tables not created  
**Fix:** Check Railway logs for database initialization errors

**Issue:** Environment variables not working  
**Fix:** Redeploy after adding env vars, check VITE_ prefix for frontend

### Debug Mode

To enable verbose logging:

**Frontend:** Open browser console  
**Backend:** Check Railway logs with filters

## Conclusion

After completing all tests:
- [ ] All critical tests pass
- [ ] No major issues found
- [ ] Performance is acceptable
- [ ] Security measures verified
- [ ] Ready for production use

Sign-off: _________________ Date: _____________
