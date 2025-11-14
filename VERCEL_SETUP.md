# BetGold Frontend - Vercel Deployment Setup

## Quick Start

This guide will help you deploy the BetGold betting platform frontend to Vercel in minutes.

## Prerequisites

- GitHub account with repository access
- Vercel account (free at https://vercel.com)
- Node.js 18+ and npm

## Step 1: GitHub Setup

The repository is already set up at: `https://github.com/bekyman531-droid/Cro.new`

Ensure the `deploy-vercel-betting-frontend` branch exists and contains the latest frontend code.

## Step 2: Vercel Project Setup

### 2.1 Create Vercel Project

1. Go to [Vercel Dashboard](https://vercel.com/dashboard)
2. Click **"Add New..."** → **"Project"**
3. Click **"Import Git Repository"**
4. Authorize GitHub access if needed
5. Select repository: `bekyman531-droid/Cro.new`
6. Click **"Import"**

### 2.2 Configure Project Settings

The Vercel dashboard will show configuration options:

#### Framework & Build Settings:
- **Framework Preset**: Vite (auto-detected)
- **Build Command**: `npm run build`
- **Output Directory**: `dist`
- **Install Command**: `npm ci`
- **Node.js Version**: 18.x (recommended) or 20.x

#### Root Directory:
- Set to **`/`** (project root)

### 2.3 Add Environment Variables

Go to **Project Settings** → **Environment Variables** and add:

```
VITE_API_URL=https://api.betting-platform.com/api
VITE_APP_NAME=BetGold
```

Set these for:
- ✅ Production
- ✅ Preview
- ✅ Development

### 2.4 Select Deployment Branch

In **Project Settings** → **Git**:
- Set **Production Branch** to: `deploy-vercel-betting-frontend`

## Step 3: Initial Deployment

### Option A: Automatic (Recommended)
1. Push code to `deploy-vercel-betting-frontend` branch
2. Vercel automatically builds and deploys
3. Check deployment status in dashboard

### Option B: Manual
1. In Vercel dashboard, click **"Deploy"**
2. Select branch: `deploy-vercel-betting-frontend`
3. Review settings and click **"Deploy"**

## Step 4: Monitor Deployment

1. View real-time build logs in Vercel dashboard
2. Check deployment status (building → ready)
3. Access the live URL when complete

Your site will be available at a Vercel URL like:
- `betting-app-production.vercel.app` (auto-generated)
- Or your custom domain if configured

## Step 5: Custom Domain (Optional)

1. Go to **Project Settings** → **Domains**
2. Add your custom domain
3. Update DNS records as instructed
4. Wait for verification (usually instant)

Recommended domains:
- `betting-app.vercel.app`
- `betgold.app` (custom)
- `app.betting-platform.com` (subdomain)

## Step 6: Test Deployment

After deployment is complete, test these pages:

### Core Pages
```
✓ Home: https://your-domain.vercel.app/
✓ Sports: https://your-domain.vercel.app/sports
✓ Casino: https://your-domain.vercel.app/casino
✓ Mini-Games: https://your-domain.vercel.app/mini-games
✓ Wallet: https://your-domain.vercel.app/wallet
✓ Profile: https://your-domain.vercel.app/profile
✓ Notifications: https://your-domain.vercel.app/notifications
✓ Support: https://your-domain.vercel.app/support
✓ Admin: https://your-domain.vercel.app/admin
```

### Check Points
- [ ] Page loads without errors
- [ ] Styles and layout display correctly
- [ ] Navigation between pages works
- [ ] No console errors in browser DevTools
- [ ] API calls work (if backend is running)

## GitHub Secrets (For CI/CD)

If using GitHub Actions for deployment, add these secrets to your repository:

1. Go to Repository Settings → Secrets and Variables → Actions
2. Add new repository secrets:

| Secret Name | Value |
|------------|-------|
| `VERCEL_TOKEN` | Get from Vercel Account Settings → Tokens |
| `VERCEL_ORG_ID` | Get from Vercel Team Settings |
| `VERCEL_PROJECT_ID` | Get from Vercel Project Settings |
| `VITE_API_URL` | Backend API endpoint |
| `VITE_APP_NAME` | BetGold |

## Environment Variables Reference

### Available Variables

| Variable | Type | Default | Description |
|----------|------|---------|-------------|
| `VITE_API_URL` | String | `http://localhost:3001/api` | Backend API base URL |
| `VITE_APP_NAME` | String | `BetGold` | Application name display |

### Using Variables in Code

```typescript
// Access in React components
const apiUrl = import.meta.env.VITE_API_URL;
const appName = import.meta.env.VITE_APP_NAME;
```

## Production Checklist

- [ ] Environment variables configured
- [ ] Build settings verified
- [ ] All pages tested and accessible
- [ ] API connectivity verified
- [ ] Analytics enabled (optional)
- [ ] Custom domain configured (optional)
- [ ] SSL certificate auto-configured
- [ ] Automatic deployments enabled
- [ ] Monitoring alerts configured (optional)

## Deployment Environments

### Preview Deployments
- Automatic for every PR and branch push
- Temporary URLs provided
- Great for testing before merging

### Production Deployment
- Only from `deploy-vercel-betting-frontend` branch
- Permanent URL: `your-domain.vercel.app`
- Auto-rollback on build failure

## Monitoring & Analytics

Vercel provides several monitoring features:

1. **Build Analytics**
   - Build time and size
   - Failed build logs
   - Deploy history

2. **Real User Monitoring (RUM)**
   - Performance metrics
   - User interactions
   - Error tracking

Enable in **Project Settings** → **Analytics**

## Performance Tips

The current configuration includes:

✅ **Code Splitting**: React vendors isolated  
✅ **Minification**: Terser with console removal  
✅ **Compression**: Gzip handled by Vercel  
✅ **Caching**: Strategic header rules included  

Monitor performance via Vercel Web Analytics.

## Troubleshooting

### Build Fails
```
1. Check Vercel build logs
2. Verify environment variables
3. Test build locally: npm run build
4. Check for TypeScript errors: npx tsc --noEmit
```

### Pages Return 404
```
1. Verify React Router configuration
2. Check build output in dist/
3. Enable "Trailing Slashes" if needed
4. Test in Vercel preview environment
```

### Slow Performance
```
1. Check bundle size in build logs
2. Review Vercel Analytics
3. Optimize images in /public
4. Check API response times
```

### Environment Variables Not Working
```
1. Verify variables set in Vercel dashboard
2. Confirm variable names (case-sensitive)
3. Check VITE_ prefix requirement
4. Rebuild deployment
```

## Rollback to Previous Version

1. Go to **Deployments** in Vercel dashboard
2. Find the previous successful deployment
3. Click **"..." → "Rollback"**
4. Confirm rollback

## Local Testing Before Deploy

```bash
# Install dependencies
npm install

# Build locally
npm run build

# Preview build
npm run preview

# Open http://localhost:4173
```

## Next Steps

1. ✅ Set up Vercel project
2. ✅ Configure environment variables
3. ✅ Deploy from branch
4. ✅ Test all pages
5. 📊 Monitor with Vercel Analytics
6. 🔄 Set up auto-deployment on PR merges
7. 🎯 Configure custom domain
8. 📱 Test on mobile devices
9. ⚡ Optimize performance
10. 📧 Set up deployment notifications

## Support

- **Vercel Docs**: https://vercel.com/docs
- **GitHub Issues**: https://github.com/bekyman531-droid/Cro.new/issues
- **Vercel Support**: https://vercel.com/support
- **Community Discord**: https://discord.gg/vercel

## Final Notes

- Deployments are free on Vercel's hobby plan
- Each push to production branch auto-deploys
- Preview URLs available for all branches
- SSL certificates auto-managed
- No server maintenance required
- Scale automatically with traffic

You're now ready to deploy! 🚀
