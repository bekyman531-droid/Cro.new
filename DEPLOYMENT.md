# Betting Platform - Production Deployment Guide

## Overview

This is a complete betting platform with:
- **Frontend**: React/Vite application
- **Backend**: NestJS with PostgreSQL, TypeORM, JWT Auth
- **Wallet**: USDT TON wallet integration
- **Features**: Sports betting, casino games, mini-games, referrals, bonuses

## Deployment Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                      Vercel (Frontend)                       │
│  - React/Next.js application                                │
│  - Deployed at: https://your-frontend-domain.vercel.app    │
└──────────────┬──────────────────────────────────────────────┘
               │
               │ API Calls
               │
┌──────────────▼──────────────────────────────────────────────┐
│                    Railway (Backend)                         │
│  - NestJS application                                       │
│  - PostgreSQL database                                      │
│  - Redis cache                                              │
│  - Running at: https://your-backend-railway.up.railway.app │
└─────────────────────────────────────────────────────────────┘
```

## Prerequisites

- Node.js 20+
- PostgreSQL 13+
- Redis 6+
- Vercel account
- Railway account
- TON wallet address for USDT

## Environment Variables

### Frontend (.env.local for Vercel)
```
NEXT_PUBLIC_API_URL=https://your-backend-api-url.com
NEXT_PUBLIC_APP_NAME=BetGold
```

### Backend (.env for Railway)
```
NODE_ENV=production
PORT=3000
DATABASE_URL=postgresql://user:pass@host:5432/betting_platform
REDIS_URL=redis://host:port
JWT_SECRET=your_jwt_secret_key
FRONTEND_URL=https://your-frontend-domain.com
TON_WALLET_ADDRESS=UQDsnXUp0ug1_lY4WSaKGN_PCLNZ_O26VE6EZK30MJpfJUIM
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret
FACEBOOK_APP_ID=your_facebook_app_id
FACEBOOK_APP_SECRET=your_facebook_app_secret
MAIL_HOST=smtp.gmail.com
MAIL_PORT=587
MAIL_USER=your_email@gmail.com
MAIL_PASSWORD=your_email_password
TWILIO_ACCOUNT_SID=your_twilio_sid
TWILIO_AUTH_TOKEN=your_twilio_token
TWILIO_PHONE_NUMBER=your_twilio_number
```

## Deployment Steps

### 1. Deploy Backend to Railway

1. **Create Railway Project**
   - Go to https://railway.app
   - Create new project
   - Select "Deploy from GitHub"
   - Connect your GitHub repository

2. **Add Database**
   - In Railway: Click "Add" → Select PostgreSQL
   - Note the DATABASE_URL

3. **Add Redis Cache**
   - In Railway: Click "Add" → Select Redis
   - Note the REDIS_URL

4. **Configure Environment Variables**
   - In Railway project settings, add all variables from `.env.example`
   - Update with actual values for:
     - TON wallet address
     - OAuth credentials
     - Email/SMS credentials
     - API keys

5. **Deploy**
   - Railway will automatically build and deploy
   - Get the production URL from Railway dashboard

### 2. Deploy Frontend to Vercel

1. **Create Vercel Project**
   - Go to https://vercel.com
   - Import project from GitHub
   - Select "frontend" directory (if not already selected)

2. **Configure Environment Variables**
   - Add environment variables:
     ```
     NEXT_PUBLIC_API_URL=https://your-railway-backend-url.com
     NEXT_PUBLIC_APP_NAME=BetGold
     ```

3. **Deploy**
   - Vercel will automatically build and deploy
   - Get the production URL

### 3. Database Migrations

Run migrations on Railway:
```bash
npm run migration:run
```

Or through Railway CLI:
```bash
railway run npm run migration:run
```

### 4. Seed Initial Data

```bash
npm run seed
```

This will create:
- Admin user
- Default games (Slots, Roulette, Blackjack, etc.)
- Bonus configurations

## Testing the Deployment

### 1. Frontend Testing
- Visit https://your-frontend-domain.com
- Should load without 404 errors
- Check browser console for API connection status

### 2. Backend API Testing
- GET https://your-backend-api-url.com/api/health
- Should return: `{"status": "ok"}`

### 3. Database Connection
```bash
curl https://your-backend-api-url.com/api/health/db
```

### 4. Authentication Flow
1. Register a new user on frontend
2. Verify email in console logs (development)
3. Login with credentials
4. Check token in localStorage

### 5. Wallet Integration
1. Login to account
2. Go to Wallet section
3. Verify TON wallet address displays correctly
4. Try deposit/withdrawal flow

### 6. Games Testing
1. Play a mini-game (Coin Toss, Dice)
2. Verify balance updates in real-time
3. Check betting history

## Monitoring & Maintenance

### View Logs

**Railway Logs:**
```bash
railway logs
```

**Vercel Logs:**
- View in Vercel dashboard under "Logs"

### Database Backups

**Automatic (Railway):**
- Railway automatically backs up PostgreSQL daily
- View backups in Railway dashboard

### Performance Monitoring

- Railway: Built-in analytics in dashboard
- Vercel: Analytics in project settings
- Frontend: Check Network tab in browser DevTools

## Troubleshooting

### 504 Gateway Timeout
- Backend might be starting up
- Check Railway logs: `railway logs`
- Verify database connection

### CORS Errors
- Update FRONTEND_URL in backend .env
- Verify API URL in frontend .env

### Database Connection Error
- Check DATABASE_URL format
- Verify PostgreSQL is running
- Check credentials match

### Wallet Integration Not Working
- Verify TON_WALLET_ADDRESS is correct
- Check TON_RPC_URL accessibility
- Verify TON_API_KEY is valid

### Email/SMS Not Sending
- Verify SMTP credentials for email
- Check Twilio credentials for SMS
- Review backend logs for errors

## Production Checklist

- [ ] Database migrations run successfully
- [ ] Admin user created
- [ ] Initial games seeded
- [ ] Bonuses configured
- [ ] Email service working
- [ ] SMS service working
- [ ] Google OAuth configured
- [ ] Facebook OAuth configured
- [ ] TON wallet address configured
- [ ] HTTPS enabled on both services
- [ ] CORS properly configured
- [ ] Database backups configured
- [ ] Monitoring alerts set up
- [ ] Rate limiting enabled
- [ ] Swagger API docs accessible

## API Documentation

After deployment, API documentation is available at:
```
https://your-backend-api-url.com/api/docs
```

## Support

For issues:
1. Check logs on Railway and Vercel
2. Verify all environment variables are set
3. Test database connectivity
4. Review error messages in browser console

## Additional Resources

- [NestJS Documentation](https://docs.nestjs.com)
- [Railway Documentation](https://docs.railway.app)
- [Vercel Documentation](https://vercel.com/docs)
- [TONWeb Documentation](https://github.com/toncenter/tonweb)
