# Deployment Checklist for Bing X Investment Platform

Use this checklist to ensure successful deployment of both frontend and backend.

## Pre-Deployment

- [ ] Repository pushed to GitHub
- [ ] All code merged to main branch (or deployment branch)
- [ ] Tested locally with development setup
- [ ] Have USDT TON wallet address ready
- [ ] Have Vercel account ready
- [ ] Have Railway account ready

## Backend Deployment (Railway)

### Setup
- [ ] Created Railway account
- [ ] Connected GitHub repository to Railway
- [ ] Created new Railway project
- [ ] Added PostgreSQL database to project

### Environment Variables
- [ ] `PORT` = `3000`
- [ ] `DATABASE_URL` (auto-provided by Railway PostgreSQL)
- [ ] `JWT_SECRET` = (generated strong secret)
- [ ] `REFERRAL_BASE_URL` = (will update after frontend deployment)
- [ ] `USDT_WALLET_ADDRESS` = (your USDT TON wallet)
- [ ] `PGSSL` = `true`
- [ ] `NODE_ENV` = `production`

### Configuration
- [ ] Root directory set to `backend`
- [ ] Build command: `npm install`
- [ ] Start command: `npm start`
- [ ] Domain generated

### Testing
- [ ] Health endpoint works: `GET /health`
- [ ] Signup endpoint works: `POST /auth/signup`
- [ ] Login endpoint works: `POST /auth/login`
- [ ] Database tables created automatically
- [ ] No errors in Railway logs

### Save for Later
- [ ] Backend URL saved: `_____________________________`

## Frontend Deployment (Vercel)

### Setup
- [ ] Created Vercel account
- [ ] Connected GitHub repository to Vercel
- [ ] Imported project to Vercel

### Environment Variables
- [ ] `VITE_API_URL` = (Railway backend URL from above)

### Configuration
- [ ] Framework preset: Vite
- [ ] Build command: `cd frontend && npm install && npm run build`
- [ ] Output directory: `frontend/dist`
- [ ] Install command: `cd frontend && npm install`

### Deployment
- [ ] Initial deployment successful
- [ ] No build errors
- [ ] Domain assigned

### Save for Later
- [ ] Frontend URL saved: `_____________________________`

## Integration

### Update Backend Reference
- [ ] Go back to Railway backend
- [ ] Update `REFERRAL_BASE_URL` environment variable with Vercel frontend URL
- [ ] Redeploy backend if needed

### CORS Configuration
- [ ] Verify backend CORS allows frontend domain
- [ ] Test API calls from frontend
- [ ] No CORS errors in browser console

## Full Integration Testing

### Authentication Flow
- [ ] Visit frontend URL
- [ ] Try to access `/dashboard` (should redirect to login)
- [ ] Click "Sign Up"
- [ ] Create new account with valid email/password
- [ ] Should redirect to dashboard after signup
- [ ] Logout
- [ ] Login with same credentials
- [ ] Should successfully login and reach dashboard

### Deposit Page
- [ ] Navigate to Deposit page
- [ ] USDT TON address is displayed correctly
- [ ] Copy address button works
- [ ] Enter amount (e.g., 25 USDT)
- [ ] Enter transaction ID
- [ ] Submit deposit
- [ ] Should show "Pending" status
- [ ] No balance amounts displayed

### Withdrawal Page
- [ ] Navigate to Withdrawal page
- [ ] Try to withdraw less than $20 (should show error)
- [ ] Enter valid amount ($20 or more)
- [ ] Enter USDT TON wallet address
- [ ] Submit withdrawal
- [ ] Should show "Pending" status
- [ ] No balance amounts displayed

### Referral Page
- [ ] Navigate to Referral page
- [ ] Referral link is displayed
- [ ] Copy referral link works
- [ ] Referral code is visible
- [ ] No balance/reward amounts displayed

### Profile Page
- [ ] Navigate to Profile page (if exists)
- [ ] User email is displayed
- [ ] Can update USDT TON address
- [ ] No balance information shown

### Dashboard
- [ ] All navigation links work
- [ ] No 404 errors
- [ ] No balance displays anywhere
- [ ] User name/email shown correctly
- [ ] Logout works and redirects to login

### Mobile Testing
- [ ] Test on mobile browser (responsive)
- [ ] All pages load correctly
- [ ] Forms are usable on mobile
- [ ] Navigation works on mobile
- [ ] No horizontal scrolling issues

### Security Checks
- [ ] Cannot access protected routes without login
- [ ] JWT token stored properly
- [ ] Logout clears authentication
- [ ] Password is masked in login/signup forms
- [ ] No sensitive data in browser console
- [ ] HTTPS enabled (Vercel & Railway default)

## Post-Deployment

### Documentation
- [ ] Update README with live URLs
- [ ] Document any deployment issues encountered
- [ ] Save environment variable values securely
- [ ] Create backup of database credentials

### Monitoring Setup
- [ ] Enable Vercel Analytics (optional)
- [ ] Set up Railway notifications
- [ ] Configure error tracking (optional)
- [ ] Set up uptime monitoring (optional)

### Performance
- [ ] Frontend loads in < 3 seconds
- [ ] API responses are fast (< 500ms)
- [ ] No console errors on frontend
- [ ] No memory leaks in backend logs

### Final URLs

**Frontend (Vercel):** `_____________________________`

**Backend (Railway):** `_____________________________`

**Database:** PostgreSQL on Railway (internal)

## Troubleshooting Reference

### Common Issues

**Frontend won't build:**
- Check `frontend/package.json` exists
- Verify Node.js version compatibility
- Review build logs in Vercel

**Backend crashes:**
- Check all environment variables are set
- Verify database connection
- Review Railway logs

**API connection fails:**
- Verify `VITE_API_URL` is correct
- Check CORS configuration
- Test API endpoint directly with curl

**Database tables not created:**
- Check Railway logs during startup
- Verify `DATABASE_URL` is set
- Check `backend/src/db/init.js`

**Login doesn't work:**
- Clear browser cache and cookies
- Check browser console for errors
- Verify backend `/auth/login` endpoint works
- Check JWT_SECRET is set in backend

## Rollback Plan

If deployment fails:

1. **Frontend:** Revert to previous Vercel deployment in dashboard
2. **Backend:** Revert to previous Railway deployment in dashboard
3. **Database:** Use Railway automatic backup to restore

## Sign-Off

Deployment completed by: `_____________________________`

Date: `_____________________________`

Verified by: `_____________________________`

Live URLs shared with team: [ ]

Documentation updated: [ ]

Monitoring alerts configured: [ ]

## Next Steps

- [ ] Share live URLs with stakeholders
- [ ] Monitor for first few hours after launch
- [ ] Gather user feedback
- [ ] Plan for future updates and features
- [ ] Set up automated backups
- [ ] Configure custom domains (if needed)
