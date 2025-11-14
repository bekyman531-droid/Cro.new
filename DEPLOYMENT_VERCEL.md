# Deploying Frontend to Vercel

This guide walks you through deploying the Bing X frontend to Vercel.

## Prerequisites

- GitHub account with this repository
- Vercel account (sign up at [vercel.com](https://vercel.com))
- Backend API already deployed and accessible

## Step-by-Step Deployment

### 1. Import Project to Vercel

1. Go to [vercel.com/new](https://vercel.com/new)
2. Click "Import Git Repository"
3. Select your GitHub repository
4. Click "Import"

### 2. Configure Project Settings

Vercel should auto-detect the configuration from `vercel.json`, but verify:

- **Framework Preset:** Vite
- **Root Directory:** Leave as is (Vercel will use the buildCommand from vercel.json)
- **Build Command:** `cd frontend && npm install && npm run build`
- **Output Directory:** `frontend/dist`
- **Install Command:** `cd frontend && npm install`

### 3. Add Environment Variables

Click on "Environment Variables" and add:

| Name | Value | Example |
|------|-------|---------|
| `VITE_API_URL` | Your Railway backend URL | `https://bingx-backend.railway.app` |

**Important:** Do NOT include a trailing slash in the API URL.

### 4. Deploy

1. Click "Deploy"
2. Wait for the build to complete (usually 1-2 minutes)
3. Once deployed, Vercel will provide you with a URL like `https://your-project.vercel.app`

### 5. Custom Domain (Optional)

1. Go to Project Settings → Domains
2. Add your custom domain (e.g., `bingx.com`)
3. Follow Vercel's instructions to configure DNS

### 6. Verify Deployment

Visit your Vercel URL and test:

1. ✅ Login page loads
2. ✅ Can't access dashboard without login
3. ✅ Can sign up for new account
4. ✅ Can login with credentials
5. ✅ Dashboard loads after login
6. ✅ Deposit page shows USDT address
7. ✅ Withdrawal page enforces $20 minimum
8. ✅ Referral page works
9. ✅ All pages are responsive on mobile

## Troubleshooting

### Build Fails

- Check that `frontend/package.json` exists
- Verify all dependencies are listed in `package.json`
- Check build logs for specific errors

### Page Not Found (404)

- Ensure `vercel.json` has the correct rewrite rules
- Check that `index.html` exists in `frontend/dist` after build

### API Connection Fails

- Verify `VITE_API_URL` environment variable is set correctly
- Ensure backend API is accessible and CORS is enabled
- Check browser console for network errors

### Environment Variables Not Working

- Make sure to prefix with `VITE_` (Vite requirement)
- Redeploy after changing environment variables
- Clear browser cache and hard reload

## Continuous Deployment

Vercel automatically deploys when you push to the main branch. To deploy from a different branch:

1. Go to Project Settings → Git
2. Change "Production Branch" to your desired branch
3. Push changes to that branch

## Vercel CLI (Optional)

Install Vercel CLI for local testing and deployment:

```bash
npm install -g vercel

# Login
vercel login

# Deploy to preview
vercel

# Deploy to production
vercel --prod
```

## Performance Tips

- Vercel automatically optimizes images and assets
- Enable "Speed Insights" in project settings for monitoring
- Use Vercel Analytics for user tracking (optional)

## Support

- Vercel Documentation: [vercel.com/docs](https://vercel.com/docs)
- Vercel Support: [vercel.com/support](https://vercel.com/support)
