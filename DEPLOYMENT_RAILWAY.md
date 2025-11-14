# Deploying Backend to Railway

This guide walks you through deploying the Bing X backend to Railway with PostgreSQL.

## Prerequisites

- GitHub account with this repository
- Railway account (sign up at [railway.app](https://railway.app))
- USDT TON wallet address for deposits

## Step-by-Step Deployment

### 1. Create New Project

1. Go to [railway.app/new](https://railway.app/new)
2. Click "Deploy from GitHub repo"
3. Select your repository
4. Click "Deploy Now"

### 2. Add PostgreSQL Database

1. In your Railway project dashboard, click "New"
2. Select "Database"
3. Choose "Add PostgreSQL"
4. Railway will automatically provision a PostgreSQL instance
5. The `DATABASE_URL` environment variable will be automatically set

### 3. Configure Environment Variables

Click on your backend service, then go to "Variables" tab. Add the following:

| Variable | Value | Notes |
|----------|-------|-------|
| `PORT` | `3000` | Application port |
| `DATABASE_URL` | (auto-set) | Provided by Railway PostgreSQL |
| `JWT_SECRET` | Generate strong secret | Use: `openssl rand -base64 32` |
| `REFERRAL_BASE_URL` | Your frontend URL | e.g., `https://bingx.vercel.app` |
| `USDT_WALLET_ADDRESS` | Your USDT TON wallet | e.g., `UQA...` |
| `PGSSL` | `true` | Enable SSL for production database |
| `NODE_ENV` | `production` | Set environment |

**Generate JWT Secret:**
```bash
openssl rand -base64 32
```

### 4. Configure Service Settings

1. Go to "Settings" tab
2. Under "Deploy":
   - **Root Directory:** `backend`
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
   - **Watch Paths:** `backend/**`

### 5. Deploy

Railway will automatically deploy. You can monitor the deployment in the "Deployments" tab.

### 6. Get Your API URL

1. Go to "Settings" tab
2. Under "Networking", click "Generate Domain"
3. Railway will provide a URL like `https://your-project.railway.app`
4. Copy this URL - you'll need it for the frontend deployment

### 7. Verify Deployment

Test your API endpoints:

```bash
# Health check
curl https://your-backend.railway.app/health

# Expected: {"status":"ok"}
```

```bash
# Test signup
curl -X POST https://your-backend.railway.app/auth/signup \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123","name":"Test User"}'
```

```bash
# Test login
curl -X POST https://your-backend.railway.app/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123"}'
```

### 8. Database Verification

The database tables are automatically created on first startup. To verify:

1. Go to your PostgreSQL service in Railway
2. Click "Data" tab to view tables
3. You should see: `users`, `deposits`, `withdrawals`, `referrals`

## Troubleshooting

### Build Fails

- Check that `backend/package.json` exists
- Verify all dependencies are listed
- Check build logs in Railway dashboard

### Database Connection Fails

- Ensure `DATABASE_URL` is set correctly
- Verify `PGSSL=true` in production
- Check that PostgreSQL service is running

### Application Crashes

- Check logs in Railway dashboard
- Verify all required environment variables are set
- Ensure `JWT_SECRET` is set and not empty

### CORS Errors

- Verify `REFERRAL_BASE_URL` matches your frontend URL
- Backend CORS is configured to allow all origins by default
- Check browser console for specific CORS errors

### Database Tables Not Created

- Check startup logs for database initialization errors
- Verify database connection is working
- Check `backend/src/db/init.js` for table creation logic

## Monitoring

### View Logs
1. Click on your backend service
2. Go to "Deployments" tab
3. Click on latest deployment
4. View real-time logs

### Database Metrics
1. Click on PostgreSQL service
2. Go to "Metrics" tab
3. Monitor connections, queries, storage

## Scaling

Railway automatically scales based on usage. For custom scaling:

1. Go to service "Settings"
2. Under "Resources", adjust:
   - Memory
   - CPU
   - Replicas (for high availability)

## Backup & Recovery

### Database Backups
Railway automatically backs up PostgreSQL databases. To restore:

1. Go to PostgreSQL service
2. Click "Backups" tab
3. Select backup to restore

### Manual Backup
```bash
# Export database
railway run pg_dump > backup.sql

# Restore database
railway run psql < backup.sql
```

## Environment-Specific Configs

### Development
```env
NODE_ENV=development
PGSSL=false
```

### Production
```env
NODE_ENV=production
PGSSL=true
```

## Railway CLI (Optional)

Install Railway CLI for advanced operations:

```bash
# Install
npm install -g @railway/cli

# Login
railway login

# Link to project
railway link

# View logs
railway logs

# Run commands
railway run npm run dev

# Deploy
railway up
```

## Cost Optimization

- Railway offers $5/month free tier
- PostgreSQL usage is metered
- Monitor usage in Railway dashboard
- Consider upgrading to Pro plan for production

## Support

- Railway Documentation: [docs.railway.app](https://docs.railway.app)
- Railway Discord: [discord.gg/railway](https://discord.gg/railway)
- Railway Support: support@railway.app
