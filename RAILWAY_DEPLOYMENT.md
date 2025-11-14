# Railway Deployment Guide

This guide provides step-by-step instructions for deploying the NestJS Betting Platform backend to Railway.

## Prerequisites

- A [Railway](https://railway.app/) account
- GitHub repository access
- Production credentials (JWT secrets, API keys, etc.)

## Step 1: Connect GitHub Repository to Railway

1. Log in to [Railway](https://railway.app/)
2. Click "New Project"
3. Select "Deploy from GitHub repo"
4. Authorize Railway to access your GitHub account if not already done
5. Select the repository containing this backend
6. Railway will automatically detect the Dockerfile and begin the initial setup

## Step 2: Provision PostgreSQL Database

1. In your Railway project dashboard, click "New"
2. Select "Database" → "Add PostgreSQL"
3. Railway will automatically provision a PostgreSQL instance
4. The `DATABASE_URL` environment variable will be automatically added to your service
5. Note: You don't need to manually set database credentials; Railway handles this automatically

## Step 3: Provision Redis (Optional but Recommended)

1. In your Railway project dashboard, click "New"
2. Select "Database" → "Add Redis"
3. Railway will automatically provision a Redis instance
4. The `REDIS_URL` environment variable will be automatically added to your service

## Step 4: Configure Environment Variables

In your Railway service settings, go to the "Variables" tab and add the following environment variables:

### Required Variables

```bash
# Application
NODE_ENV=production
PORT=3000

# JWT Authentication
JWT_SECRET=<generate-a-secure-random-string>
JWT_EXPIRES_IN=7d

# TON/USDT Configuration
TON_API_KEY=<your-ton-api-key>
USDT_CONTRACT_ADDRESS=UQDsnXUp0ug1_lY4WSaKGN_PCLNZ_O26VE6EZK30MJpfJUIM
TON_WALLET_SECRET=<your-ton-wallet-secret>

# Admin Account
ADMIN_EMAIL=admin@yourdomain.com
ADMIN_PASSWORD=<secure-admin-password>
```

### Optional Variables (for full functionality)

```bash
# SMTP for Email Notifications
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=<your-email@gmail.com>
SMTP_PASS=<your-app-specific-password>

# Twilio for SMS
TWILIO_ACCOUNT_SID=<your-twilio-account-sid>
TWILIO_AUTH_TOKEN=<your-twilio-auth-token>
TWILIO_PHONE_NUMBER=<your-twilio-phone-number>

# Google OAuth (optional)
GOOGLE_CLIENT_ID=<your-google-client-id>
GOOGLE_CLIENT_SECRET=<your-google-client-secret>

# Facebook OAuth (optional)
FACEBOOK_APP_ID=<your-facebook-app-id>
FACEBOOK_APP_SECRET=<your-facebook-app-secret>

# CORS Configuration
ALLOWED_ORIGINS=https://yourdomain.com,https://www.yourdomain.com

# Application Settings
RATE_LIMIT_TTL=60
RATE_LIMIT_MAX=100
MIN_WITHDRAWAL=20
REFERRAL_BONUS=5
REFERRAL_MIN_DEPOSIT=10
MAX_FILE_SIZE=5242880
```

**Note:** Railway automatically provides `DATABASE_URL` and `REDIS_URL` when you provision those services. You don't need to set them manually.

## Step 5: Set Deployment Branch

1. In your Railway service settings, go to "Settings"
2. Under "Source Repo", set the branch to `feat-betting-backend-complete`
3. Or merge the `feat-betting-backend-complete` branch into your `main` branch first

## Step 6: Deploy the Backend

1. Railway will automatically build and deploy when you push to the configured branch
2. To trigger a manual deployment:
   - Go to the "Deployments" tab
   - Click "Deploy"
3. Monitor the build logs to ensure everything builds successfully
4. The Dockerfile will be used for the build process

## Step 7: Get API Endpoint URL

1. Once deployment is complete, go to the "Settings" tab
2. Click "Generate Domain" under the "Domains" section
3. Railway will provide a public URL like: `https://your-project-name.up.railway.app`
4. Save this URL for frontend integration

## Step 8: Verify Swagger API Documentation

1. Visit: `https://your-project-name.up.railway.app/api/docs`
2. You should see the Swagger UI with all API endpoints documented
3. Test the authentication and other endpoints using the Swagger interface

## Step 9: Test Health Check and Critical Endpoints

### Health Check
```bash
curl https://your-project-name.up.railway.app/health
```

Expected response:
```json
{
  "status": "healthy",
  "uptime": 123.456,
  "memory": {...},
  "metrics": {...}
}
```

### Test Authentication
```bash
# Register a new user
curl -X POST https://your-project-name.up.railway.app/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123","phone":"+1234567890"}'

# Login
curl -X POST https://your-project-name.up.railway.app/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123"}'
```

### Test Wallet Endpoints
```bash
# Get wallet balance (requires authentication)
curl -X GET https://your-project-name.up.railway.app/wallet/balance \
  -H "Authorization: Bearer <your-jwt-token>"
```

### Test Games Endpoints
```bash
# Get available games
curl -X GET https://your-project-name.up.railway.app/games
```

## Available API Endpoints

Once deployed, the following modules are available:

- **Authentication** (`/auth/*`)
  - Register, Login, OAuth, Password Reset
  
- **Users** (`/users/*`)
  - Profile management, User data
  
- **Wallet** (`/wallet/*`)
  - Balance, Deposits, Withdrawals, Transaction history
  
- **Games** (`/games/*`)
  - Slots, Roulette, Blackjack, Crash, Dice, Coin Toss
  
- **Betting** (`/betting/*`)
  - Sports events, Place bets, Parlay bets, Bet history
  
- **Bonuses** (`/bonuses/*`)
  - Available bonuses, Claim bonuses
  
- **Referrals** (`/referrals/*`)
  - Referral codes, Referral rewards
  
- **Notifications** (`/notifications/*`)
  - User notifications, Notification settings
  
- **KYC** (`/kyc/*`)
  - Document upload, Verification status
  
- **Admin** (`/admin/*`)
  - Dashboard, User management, Financial reports
  
- **Transactions** (`/transactions/*`)
  - Transaction history, Transaction details

## Monitoring and Maintenance

### View Logs
1. Go to your Railway project dashboard
2. Click on your service
3. Go to the "Deployments" tab
4. Click on any deployment to view logs

### Database Management
1. Railway provides a PostgreSQL database
2. You can connect to it using the connection details in the "Variables" tab
3. Use tools like DBeaver, pgAdmin, or psql for database management

### Scaling
1. Railway automatically scales based on your plan
2. For custom scaling, adjust resources in the service settings

### Environment Updates
1. To update environment variables:
   - Go to "Variables" tab
   - Update the variable
   - Railway will automatically redeploy

## Troubleshooting

### Build Fails
- Check the build logs in Railway
- Ensure all dependencies in `package.json` are correct
- Verify Dockerfile is properly configured

### Application Won't Start
- Check that all required environment variables are set
- Verify `DATABASE_URL` is properly configured by Railway
- Check application logs for specific errors

### Database Connection Issues
- Ensure PostgreSQL is provisioned and running
- Verify `DATABASE_URL` is in the environment variables
- Check that SSL is enabled for production (automatically handled)

### Redis Connection Issues
- Ensure Redis is provisioned if using Bull queues
- Verify `REDIS_URL` is in the environment variables
- Check Redis service status in Railway dashboard

## Security Considerations

1. **Secrets**: Never commit secrets to the repository. Use Railway's environment variables.
2. **JWT_SECRET**: Generate a strong, random string for production
3. **Admin Password**: Use a strong password and change it immediately after first login
4. **CORS**: Configure `ALLOWED_ORIGINS` to only allow your frontend domains
5. **Rate Limiting**: Already configured to prevent abuse
6. **HTTPS**: Railway provides HTTPS by default

## Support

For Railway-specific issues, refer to:
- [Railway Documentation](https://docs.railway.app/)
- [Railway Discord Community](https://discord.gg/railway)

For application-specific issues, check the main README.md or create an issue in the repository.
