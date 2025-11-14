# Bing X Investment Platform

A full-stack investment platform with frontend (React/Vite) and backend (Node.js/Express) built for secure user authentication, deposits, withdrawals, and referral tracking.

## 🚀 Quick Start

**Want to deploy in 30 minutes?** See [QUICK_START.md](QUICK_START.md)

## 📚 Documentation

- **[QUICK_START.md](QUICK_START.md)** - Deploy in 30 minutes
- **[DEPLOYMENT_VERCEL.md](DEPLOYMENT_VERCEL.md)** - Frontend deployment guide
- **[DEPLOYMENT_RAILWAY.md](DEPLOYMENT_RAILWAY.md)** - Backend deployment guide
- **[DEPLOYMENT_CHECKLIST.md](DEPLOYMENT_CHECKLIST.md)** - Step-by-step checklist
- **[DEPLOYMENT_SUMMARY.md](DEPLOYMENT_SUMMARY.md)** - Complete deployment overview
- **[TESTING_GUIDE.md](TESTING_GUIDE.md)** - Comprehensive testing instructions

## Project Structure

```
.
├── frontend/          # React + Vite + TypeScript + Tailwind CSS
├── backend/           # Node.js + Express + PostgreSQL
├── vercel.json        # Vercel deployment config (frontend)
└── railway.json       # Railway deployment config (backend)
```

## Deployment

### Frontend - Vercel

**Live URL:** https://bingx.vercel.app (to be configured)

1. **Connect Repository to Vercel:**
   - Go to [vercel.com](https://vercel.com)
   - Import your GitHub repository
   - Vercel will auto-detect the configuration from `vercel.json`

2. **Environment Variables:**
   Set the following in Vercel dashboard:
   ```
   VITE_API_URL=https://your-backend-api.railway.app
   ```

3. **Build Settings:**
   - Framework Preset: Vite
   - Build Command: `cd frontend && npm install && npm run build`
   - Output Directory: `frontend/dist`
   - Install Command: `cd frontend && npm install`

4. **Deploy:**
   - Push to main branch to trigger automatic deployment
   - Or use Vercel CLI: `vercel --prod`

### Backend - Railway

**Live URL:** https://bingx-backend.railway.app (to be configured)

1. **Connect Repository to Railway:**
   - Go to [railway.app](https://railway.app)
   - Create new project from GitHub repo
   - Railway will auto-detect Node.js

2. **Add PostgreSQL Database:**
   - In Railway project, click "New" → "Database" → "Add PostgreSQL"
   - Railway will automatically provide `DATABASE_URL` environment variable

3. **Environment Variables:**
   Set the following in Railway dashboard:
   ```
   PORT=3000
   DATABASE_URL=<automatically provided by Railway>
   JWT_SECRET=<generate-a-strong-random-secret>
   REFERRAL_BASE_URL=https://bingx.vercel.app
   USDT_WALLET_ADDRESS=<your-usdt-ton-wallet-address>
   PGSSL=true
   NODE_ENV=production
   ```

4. **Deploy Settings:**
   - Root Directory: `backend`
   - Build Command: `npm install`
   - Start Command: `npm start`

5. **Deploy:**
   - Railway automatically deploys on push to main branch
   - Or use Railway CLI: `railway up`

## Environment Variables Reference

### Frontend (.env)
```env
VITE_API_URL=https://your-backend-api.railway.app
```

### Backend (.env)
```env
PORT=3000
DATABASE_URL=postgresql://user:password@host:5432/database
JWT_SECRET=your-secret-key-here
REFERRAL_BASE_URL=https://bingx.vercel.app
USDT_WALLET_ADDRESS=UQAaBcDeFgHiJkLmNoPqRsTuVwXyZ123456789AbCdEfGhIjK
PGSSL=true
NODE_ENV=production
```

## Testing the Deployment

### 1. Test Backend Health
```bash
curl https://your-backend-api.railway.app/health
# Should return: {"status":"ok"}
```

### 2. Test User Registration
```bash
curl -X POST https://your-backend-api.railway.app/auth/signup \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123","name":"Test User"}'
```

### 3. Test User Login
```bash
curl -X POST https://your-backend-api.railway.app/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123"}'
```

### 4. Test Frontend
1. Visit https://bingx.vercel.app
2. Try to access dashboard (should redirect to login)
3. Sign up with a new account
4. Login and access dashboard
5. Test deposit page (should show USDT address)
6. Test withdrawal page (should enforce $20 minimum)
7. Test referral page
8. Test on mobile devices

## Features

### Frontend
- ✅ Login gate (no access without authentication)
- ✅ User authentication (signup/login)
- ✅ Dashboard (no balance displays)
- ✅ Deposit page with TXID input
- ✅ Withdrawal page with $20 minimum validation
- ✅ Referral page (no balance amounts shown)
- ✅ Responsive design
- ✅ Connected to backend API

### Backend
- ✅ JWT-based authentication
- ✅ PostgreSQL database with auto-initialization
- ✅ User registration and login endpoints
- ✅ Deposit submission (always returns "Pending")
- ✅ Withdrawal submission (always returns "Pending")
- ✅ Referral tracking
- ✅ Profile management
- ✅ USDT wallet address endpoint
- ✅ No balance data exposure

## API Endpoints

### Authentication
- `POST /auth/signup` - Register new user
- `POST /auth/login` - Login user

### Deposits & Withdrawals
- `POST /deposits` - Submit deposit (requires auth)
- `POST /withdrawals` - Submit withdrawal (requires auth)

### Wallet
- `GET /wallet/deposit-address` - Get platform USDT wallet address

### Referrals
- `GET /referral-link` - Get user's referral link
- `GET /referral-history` - Get referral history

### Profile
- `POST /profile` - Get/update user profile

### Health
- `GET /health` - Service health check

## Local Development

### Frontend
```bash
cd frontend
npm install
npm run dev
```

### Backend
```bash
cd backend
npm install
cp .env.example .env
# Edit .env with your local settings
npm run dev
```

## Security Notes

- All passwords are hashed with bcrypt
- JWT tokens are used for authentication
- Database uses SSL in production
- CORS is enabled for frontend-backend communication
- Input validation on all endpoints
- No sensitive balance data exposed in API responses

## Support

For issues or questions, please create an issue in the GitHub repository.
