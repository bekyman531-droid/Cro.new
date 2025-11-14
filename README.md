# 🎰 Betting Platform - Complete Production Ready System

A full-stack betting platform with real-time games, sports betting, USDT TON wallet integration, and comprehensive admin management.

## 🚀 Quick Start (5 Minutes)

**See [START_HERE.md](./START_HERE.md) for immediate deployment!**

## 📋 What's Inside

### ✅ Complete Features

- **User System**: Registration, Email/Phone OTP, Social Login (Google, Facebook)
- **Sports Betting**: Live events, real-time odds, bet placement
- **Casino Games**: Slots, Roulette, Blackjack with real payouts
- **Mini-Games**: Crash, Coin Toss, Dice, Spin & Win, Aviator
- **USDT TON Wallet**: Real blockchain integration for deposits/withdrawals
- **Real Balance System**: Live updates, transaction history
- **Referral Program**: Earn $5 per referral (min $10 deposit)
- **Bonus System**: Welcome, daily, deposit, referral, and promo bonuses
- **Notifications**: Email, SMS, and push notifications
- **KYC Verification**: ID and selfie upload for enhanced accounts
- **Admin Dashboard**: Full user, game, and transaction management
- **Rate Limiting**: Protection against abuse
- **API Documentation**: Full Swagger/OpenAPI docs

### 🏗️ Architecture

```
Frontend (React/Vite) → Vercel
    ↓ API Calls ↓
Backend (NestJS) → Railway
    ↓
PostgreSQL + Redis → Railway
```

## 📚 Documentation

1. **[START_HERE.md](./START_HERE.md)** - 5-minute deployment guide ⭐
2. **[DEPLOYMENT.md](./DEPLOYMENT.md)** - Full deployment documentation
3. **[PROJECT_SUMMARY.md](./PROJECT_SUMMARY.md)** - Complete project overview

## 🛠️ Technology Stack

| Layer | Tech | Version |
|-------|------|---------|
| **Frontend** | React | 19.x |
| **Frontend Build** | Vite | 7.x |
| **Styling** | Tailwind CSS | 4.x |
| **Backend** | NestJS | 10.x |
| **Database** | PostgreSQL | 13+ |
| **ORM** | TypeORM | 0.3.x |
| **Auth** | JWT + Passport | Latest |
| **Cache** | Redis | 7.x |
| **Deployment** | Vercel + Railway | Latest |

## 📦 Project Structure

```
betting-platform/
├── apps/api/                    # Backend (NestJS)
│   ├── src/
│   │   ├── auth/               # JWT, OAuth authentication
│   │   ├── users/              # User management
│   │   ├── wallet/             # USDT TON wallet
│   │   ├── games/              # Casino & mini-games
│   │   ├── betting/            # Sports betting
│   │   ├── bonuses/            # Bonus management
│   │   ├── referrals/          # Referral tracking
│   │   ├── notifications/      # Email, SMS, push
│   │   ├── admin/              # Admin features
│   │   ├── kyc/                # KYC verification
│   │   └── health/             # Health checks
│   └── Dockerfile, package.json
│
├── frontend/                   # Frontend (React)
│   ├── src/
│   │   ├── pages/             # 11 main pages
│   │   ├── components/        # Reusable UI components
│   │   ├── context/           # React Context (Auth)
│   │   └── types/             # TypeScript definitions
│   ├── public/                # Static assets
│   ├── vite.config.ts         # Vite config
│   └── tailwind.config.js     # Tailwind config
│
├── docker-compose.yml         # Local development
├── Dockerfile                 # Production image
├── Procfile                   # Railway config
├── vercel.json                # Vercel config
├── .env.example               # Environment template
└── package.json               # Dependencies

```

## 🚀 Deployment

### Prerequisites
- GitHub account with this repo
- Vercel account (free)
- Railway account (free)
- TON wallet address for USDT

### Step 1: Deploy Backend (Railway)
1. Go to https://railway.app
2. Create project from GitHub
3. Add PostgreSQL and Redis
4. Configure environment variables
5. Deploy! 🚀

### Step 2: Deploy Frontend (Vercel)
1. Go to https://vercel.com
2. Import GitHub repo
3. Set environment variables
4. Deploy! 🚀

### Step 3: Run Migrations
```bash
railway run npm run migration:run
```

**Total Time: ~10 minutes**

See [START_HERE.md](./START_HERE.md) for step-by-step guide.

## 🔑 Environment Variables

### Backend `.env`
```
NODE_ENV=production
PORT=3000
DATABASE_URL=postgresql://...  # From Railway
REDIS_URL=redis://...           # From Railway
JWT_SECRET=your_secret_key
FRONTEND_URL=https://your-app.vercel.app
TON_WALLET_ADDRESS=UQDsnXUp0ug1_lY4WSaKGN_PCLNZ_O26VE6EZK30MJpfJUIM
GOOGLE_CLIENT_ID=...
GOOGLE_CLIENT_SECRET=...
# ... more in .env.example
```

### Frontend `.env`
```
NEXT_PUBLIC_API_URL=https://your-backend.railway.app/api
NEXT_PUBLIC_APP_NAME=BetGold
```

See `.env.example` for complete list.

## 📱 Features by Page

| Page | Features |
|------|----------|
| **Home** | Dashboard, balance display, quick stats |
| **Login** | Email/password, OTP, Google, Facebook |
| **Register** | Full registration with email verification |
| **Sports** | Browse events, place bets, live odds |
| **Casino** | Slots, Roulette, Blackjack, real payouts |
| **Mini-Games** | Crash, Dice, Coin Toss, Aviator |
| **Wallet** | TON integration, deposit, withdraw, history |
| **Profile** | Account settings, KYC, preferences |
| **Admin** | Users, games, bonuses, transactions |
| **Notifications** | In-app and system notifications |
| **Support** | FAQ, contact form |

## 🎮 Game Types

### Sports Betting
- Real events with live odds
- Multiple bet types (Win/Draw/Loss, Over/Under, etc.)
- Parlay support
- Live score tracking

### Casino Games
- **Slots**: Multiple themed machines
- **Roulette**: European & American variants
- **Blackjack**: Classic card game with dealer

### Mini-Games (Quick Play)
- **Crash**: High-risk, high-reward game
- **Coin Toss**: 50/50 bet
- **Dice**: Multiple outcome predictions
- **Spin & Win**: Fortune wheel
- **Aviator**: Flight multiplier game

All games feature:
- Real-time balance updates
- Instant payouts
- Complete history
- Fair odds

## 💰 Wallet Integration

- **Blockchain**: TON network USDT
- **Real Address**: `UQDsnXUp0ug1_lY4WSaKGN_PCLNZ_O26VE6EZK30MJpfJUIM`
- **Deposit**: Direct blockchain deposit with confirmation
- **Withdrawal**: Min $20, processed within 24 hours
- **Real Balance**: Live blockchain synced

## 👥 Referral System

- Earn $5 per successful referral
- Referral must deposit minimum $10
- Unlimited earning potential
- Track referrals in profile
- Real payouts

## 🎁 Bonus System

| Type | Amount | Condition |
|------|--------|-----------|
| Welcome | $50 | First deposit |
| Daily Login | $5 | Every day |
| Deposit | 10% | On each deposit |
| Referral | $5 | Per referral |
| Promo | Varies | Promotional codes |

## 🔐 Security

- ✅ JWT authentication with 7-day expiration
- ✅ Password hashing with bcrypt
- ✅ Rate limiting (100 req/min per IP)
- ✅ CORS protection
- ✅ SQL injection prevention via ORM
- ✅ XSS protection with React
- ✅ HTTPS enforced in production
- ✅ Database SSL connections

## 📊 Database Schema

- **11 core tables** for all features
- **Automatic migrations** with TypeORM
- **Indices** on high-query columns
- **Relationships** properly defined
- **Foreign keys** for data integrity

## 🔍 API Endpoints

### Authentication
- `POST /auth/register` - Register user
- `POST /auth/login` - Login
- `POST /auth/login/phone` - Phone OTP login
- `GET /auth/google` - Google OAuth
- `GET /auth/facebook` - Facebook OAuth

### Games
- `GET /games` - List all games
- `POST /games/:id/play` - Start game session
- `POST /games/:id/result` - Submit result

### Wallet
- `GET /wallet/balance` - Get balance
- `POST /wallet/deposit` - Deposit USDT
- `POST /wallet/withdraw` - Withdraw USDT
- `GET /wallet/history` - Transaction history

### Betting
- `GET /events` - List sports events
- `POST /bets` - Place bet
- `GET /bets/history` - Bet history

Full API docs at: `https://your-backend/api/docs`

## 🏃 Local Development

```bash
# Setup
npm install
docker-compose up

# Backend runs on :3000
# Frontend runs on :3001
# PostgreSQL on :5432
# Redis on :6379

# Seed database
npm run seed

# Run migrations
npm run migration:run
```

## 🧪 Testing Credentials

After deployment, create test accounts:
- **Admin**: admin@betgold.com / password
- **User**: user@example.com / password

## 📈 Monitoring

### Railway Dashboard
- Real-time logs
- CPU/Memory usage
- Database metrics
- Deployment history

### Vercel Dashboard
- Build logs
- Performance metrics
- Analytics
- Error tracking

### Health Checks
```bash
curl https://your-backend/api/health
curl https://your-backend/api/health/db
```

## 🐛 Troubleshooting

### Frontend 404?
- Check `NEXT_PUBLIC_API_URL` is set
- Verify backend URL is correct
- Check browser console for errors

### Can't login?
- Backend running? `curl /health`
- Database connected? `curl /health/db`
- Email service working? Check backend logs

### Games not saving?
- Database connected?
- Redis running?
- API returning 200?

### Balance not updating?
- WebSocket connected?
- Backend logs for errors
- Check network tab in DevTools

## 📞 Support Resources

1. **API Documentation**: `https://your-backend/api/docs`
2. **Backend Logs**: `railway logs`
3. **Frontend Logs**: Vercel dashboard → Logs
4. **Database**: Railway pgAdmin interface
5. **Environment Variables**: Check .env.example

## 🎯 Deployment Checklist

- [ ] Database configured
- [ ] Environment variables set
- [ ] Migrations run
- [ ] Admin user created
- [ ] Games seeded
- [ ] Email working
- [ ] SMS working
- [ ] OAuth configured
- [ ] TON wallet added
- [ ] Health checks passing
- [ ] API docs accessible
- [ ] CORS configured
- [ ] Rate limiting enabled
- [ ] Backups configured
- [ ] Monitoring set up

## 📄 File Guide

| File | Purpose |
|------|---------|
| `START_HERE.md` | Quick 5-min deployment ⭐ |
| `DEPLOYMENT.md` | Full deployment guide |
| `PROJECT_SUMMARY.md` | Complete overview |
| `.env.example` | Environment template |
| `vercel.json` | Vercel config |
| `Procfile` | Railway config |
| `docker-compose.yml` | Local dev setup |
| `Dockerfile` | Production image |

## 🚀 Production Ready

This platform is **fully production ready** with:

✅ Complete feature set
✅ Real database schema
✅ Real wallet integration
✅ Secure authentication
✅ Performance optimized
✅ Error handling
✅ Monitoring ready
✅ Scalable architecture
✅ Docker configured
✅ CI/CD ready

**Deploy to production in 10 minutes!**

## 📜 License

ISC License - See LICENSE file

## 🎉 Get Started

1. Read [START_HERE.md](./START_HERE.md)
2. Deploy to Railway
3. Deploy to Vercel
4. Run migrations
5. Start playing!

---

**Questions?** Check the docs or see API documentation at `/api/docs`

**Need help deploying?** See [DEPLOYMENT.md](./DEPLOYMENT.md)

**Want a quick overview?** See [PROJECT_SUMMARY.md](./PROJECT_SUMMARY.md)

Happy betting! 🎲
