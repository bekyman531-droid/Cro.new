# BetGold Frontend - Vercel Deployment Guide

## Overview
This document describes how to deploy the BetGold betting platform frontend to Vercel.

## Prerequisites
- GitHub account with access to the repository
- Vercel account (https://vercel.com)
- Node.js 18+ and npm installed locally

## Deployment Steps

### 1. Connect GitHub Repository to Vercel

1. Go to [Vercel Dashboard](https://vercel.com/dashboard)
2. Click "New Project" or "Add New..."
3. Select "Import Git Repository"
4. Authorize Vercel to access your GitHub account
5. Select the repository: `bekyman531-droid/Cro.new`
6. Click "Import"

### 2. Configure Build Settings

Vercel should auto-detect the framework as Vite. Verify these settings:

- **Framework Preset**: Vite
- **Build Command**: `npm run build`
- **Output Directory**: `dist`
- **Install Command**: `npm ci`
- **Node.js Version**: 18.x (or higher)

### 3. Set Environment Variables

In the Vercel project settings, add the following environment variables:

| Variable | Value | Description |
|----------|-------|-------------|
| `VITE_API_URL` | `https://api.betting-platform.com/api` | Backend API endpoint |
| `VITE_APP_NAME` | `BetGold` | Application display name |

To add environment variables:
1. Go to Project Settings → Environment Variables
2. Add each variable for each deployment (Production, Preview, Development)

### 4. Deploy from Branch

#### Option A: Automatic Deployment (Recommended)
1. Set the production branch to `deploy-vercel-betting-frontend`
2. Every push to this branch will trigger automatic deployment

#### Option B: Manual Deployment
1. Select the branch in the Vercel dashboard
2. Click "Deploy"

### 5. Monitor Deployment

- Vercel provides real-time build logs
- Check the deployment status in the dashboard
- Verify the deployment URL

### 6. Custom Domain

To add a custom domain:
1. Go to Project Settings → Domains
2. Add your custom domain (e.g., `betting-app.vercel.app`)
3. Update DNS records as instructed by Vercel

## Testing Pages

After deployment, verify all pages load correctly:

- [ ] Home - `/` (Landing page with stats and quick actions)
- [ ] Sports - `/sports` (Sports betting interface)
- [ ] Casino - `/casino` (Casino games)
- [ ] Mini-Games - `/mini-games` (Quick betting games)
- [ ] Wallet - `/wallet` (Account wallet and transactions)
- [ ] Profile - `/profile` (User profile and settings)
- [ ] Notifications - `/notifications` (User notifications)
- [ ] Support - `/support` (Support and FAQs)
- [ ] Admin Dashboard - `/admin` (Admin control panel)

## Environment Configuration

### Local Development
```bash
# Create .env.local file
VITE_API_URL=http://localhost:3001/api
VITE_APP_NAME=BetGold
```

### Production
Set through Vercel dashboard as described in Step 3.

## Build and Preview

### Build Locally
```bash
npm install
npm run build
npm run preview
```

### Development Server
```bash
npm install
npm run dev
```

The app will be available at `http://localhost:5173`

## Performance Optimizations

The Vite configuration includes:
- Code splitting with React vendor chunk isolation
- Minification with Terser (console.log removed in production)
- Source map disabled in production
- Gzip compression (handled by Vercel)

## Monitoring and Analytics

Vercel provides:
- Build logs and deployment history
- Performance metrics and analytics
- Real User Monitoring (RUM)
- Error tracking and reports

Access these in Project Settings → Analytics.

## Troubleshooting

### Build Fails
1. Check the build logs in Vercel dashboard
2. Verify all environment variables are set
3. Run `npm run build` locally to reproduce

### Pages Not Loading
1. Check browser console for errors
2. Verify API endpoint in environment variables
3. Check CORS configuration on backend

### Performance Issues
1. Check Vercel Analytics
2. Review bundle size in build logs
3. Optimize images and assets in `/public`

## Rollback

To rollback to a previous deployment:
1. Go to Deployments in Vercel dashboard
2. Find the previous successful deployment
3. Click "Rollback" or redeploy from earlier commit

## Additional Resources

- [Vercel Documentation](https://vercel.com/docs)
- [Vite Documentation](https://vitejs.dev)
- [React Documentation](https://react.dev)
- [Tailwind CSS Documentation](https://tailwindcss.com)

## Support

For deployment issues, contact:
- Vercel Support: https://vercel.com/support
- GitHub Issues: https://github.com/bekyman531-droid/Cro.new/issues
