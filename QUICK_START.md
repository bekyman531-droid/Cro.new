# Quick Start Guide - Bing X Platform

Get the Bing X platform deployed in minutes.

## Prerequisites

- GitHub account
- Vercel account (free tier works)
- Railway account (free tier works)
- USDT TON wallet address

## 30-Minute Deployment

### Step 1: Backend (Railway) - 15 minutes

1. **Go to Railway:** https://railway.app/new
2. **Deploy from GitHub:**
   - Click "Deploy from GitHub repo"
   - Select this repository
   - Railway auto-detects Node.js

3. **Add PostgreSQL:**
   - Click "New" → "Database" → "Add PostgreSQL"
   - `DATABASE_URL` is automatically set

4. **Configure Backend:**
   - Click backend service → "Settings"
   - Set "Root Directory" to: `backend`
   - Set "Start Command" to: `npm start`

5. **Set Environment Variables:**
   - Click "Variables" tab
   - Add these variables:
     ```
     PORT=3000
     JWT_SECRET=<run: openssl rand -base64 32>
     REFERRAL_BASE_URL=https://temp.vercel.app
     USDT_WALLET_ADDRESS=<your-wallet-address>
     PGSSL=true
     NODE_ENV=production
     ```

6. **Generate Domain:**
   - Settings → "Networking"
   - Click "Generate Domain"
   - Copy the URL (e.g., `https://abc123.railway.app`)

7. **Verify:**
   ```bash
   curl https://your-backend.railway.app/health
   ```

### Step 2: Frontend (Vercel) - 10 minutes

1. **Go to Vercel:** https://vercel.com/new
2. **Import Repository:**
   - Click "Import Git Repository"
   - Select this repository
   - Vercel auto-detects Vite

3. **Configure Build:**
   - Framework: Vite
   - Leave other settings default (vercel.json handles it)

4. **Set Environment Variable:**
   - Click "Environment Variables"
   - Add: `VITE_API_URL` = Your Railway URL from Step 1

5. **Deploy:**
   - Click "Deploy"
   - Wait 2-3 minutes
   - Copy the Vercel URL (e.g., `https://bingx.vercel.app`)

### Step 3: Update Backend - 5 minutes

1. **Go back to Railway**
2. **Update `REFERRAL_BASE_URL`:**
   - Click backend service → "Variables"
   - Update `REFERRAL_BASE_URL` to your Vercel URL
   - Railway auto-redeploys

### Step 4: Test - 5 minutes

1. **Visit your Vercel URL**
2. **Sign up:**
   - Name: Test User
   - Email: test@example.com
   - Password: password123
3. **Try all features:**
   - ✅ Login works
   - ✅ Dashboard loads
   - ✅ Deposit page shows wallet
   - ✅ Withdrawal enforces $20 min
   - ✅ Referral link works

## Done! 🎉

Your Bing X platform is live:
- **Frontend:** `https://your-project.vercel.app`
- **Backend:** `https://your-project.railway.app`

## Next Steps

- [ ] Test all features (see TESTING_GUIDE.md)
- [ ] Share URLs with team
- [ ] Set up custom domain (optional)
- [ ] Monitor logs for issues

## Troubleshooting

### Backend won't start
- Check Railway logs
- Verify all env vars are set
- Ensure PostgreSQL is running

### Frontend can't connect to backend
- Verify `VITE_API_URL` is correct
- Check for CORS errors in browser console
- Ensure backend is accessible

### Database tables not created
- Check Railway logs during startup
- Tables auto-create on first start
- Verify `DATABASE_URL` is set

## Commands Cheat Sheet

### Generate JWT Secret
```bash
openssl rand -base64 32
```

### Test Backend Health
```bash
curl https://your-backend.railway.app/health
```

### Test Backend Signup
```bash
curl -X POST https://your-backend.railway.app/auth/signup \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123","name":"Test"}'
```

### View Railway Logs
```bash
railway logs
```

### Deploy to Vercel (CLI)
```bash
vercel --prod
```

## Support

- Full documentation: See README.md
- Detailed deployment: See DEPLOYMENT_*.md files
- Testing guide: See TESTING_GUIDE.md
- Deployment checklist: See DEPLOYMENT_CHECKLIST.md

## Free Tier Limits

**Railway:**
- $5 free credit/month
- Suitable for development/testing
- Upgrade for production

**Vercel:**
- 100GB bandwidth/month
- Unlimited deployments
- Free SSL certificates

Both platforms scale automatically as needed.
