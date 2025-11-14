# 🚀 Quick Start: Deploy to Netlify

Get your BetGold betting app live in 5 minutes!

## Prerequisites

- GitHub account
- Netlify account (free tier) - [Sign up here](https://app.netlify.com/signup)

## Step-by-Step Deployment

### 1. Push to GitHub

If you haven't already, push this repository to GitHub:

```bash
# If this is a new repository
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
git push -u origin deploy-betting-app-netlify-live

# If you're updating an existing repository
git push
```

### 2. Connect to Netlify

1. Go to [Netlify](https://app.netlify.com)
2. Click **"Add new site"** → **"Import an existing project"**
3. Choose **GitHub** as your Git provider
4. Authorize Netlify to access your GitHub account
5. Select your repository from the list

### 3. Configure Build Settings

Netlify should auto-detect the settings from `netlify.toml`, but verify:

- **Branch to deploy**: `deploy-betting-app-netlify-live` (or your main branch)
- **Build command**: `npm install && npm run build`
- **Publish directory**: `dist`
- **Functions directory**: `netlify/functions`

### 4. Set Environment Variables (Optional)

Go to **Site settings** → **Environment variables** → **Add a variable**

Add these variables for TON wallet integration:
```
VITE_TON_WALLET_ADDRESS = your_ton_wallet_address
VITE_TON_NETWORK = testnet
VITE_TON_API_KEY = your_ton_api_key
VITE_APP_NAME = BetGold
```

### 5. Deploy!

Click **"Deploy site"**

Netlify will:
1. Clone your repository
2. Install dependencies
3. Build your app
4. Deploy frontend and serverless functions
5. Generate your live URL

⏱️ This usually takes 1-2 minutes.

### 6. Get Your Live URLs

Once deployed, you'll get:

**Frontend URL**: `https://your-site-name.netlify.app`
**API URL**: Same domain with `/.netlify/functions` prefix

Example:
- Frontend: `https://betgold-app.netlify.app`
- API Health: `https://betgold-app.netlify.app/.netlify/functions/health`

### 7. Test Your Deployment

Visit your live URL and verify:

✅ **Homepage loads** with dark theme and gold accents
✅ **Navigation works** - click through pages (no 404 errors)
✅ **Login page** appears correctly
✅ **Responsive design** works on mobile

**Quick Test**: Visit `/test-deployment.html` on your site for automated tests:
```
https://your-site-name.netlify.app/test-deployment.html
```

### 8. Test the API

Test the health endpoint:
```bash
curl https://your-site-name.netlify.app/.netlify/functions/health
```

Should return:
```json
{
  "status": "ok",
  "message": "BetGold API is running",
  "timestamp": "...",
  "version": "1.0.0"
}
```

## Default Login Credentials

**Admin Access**:
- Email: `admin@betgold.com`
- Password: (any password works - it's mock auth)

**Regular User**:
- Email: (any email)
- Password: (any password)

## Custom Domain (Optional)

1. In Netlify dashboard, go to **Site settings** → **Domain management**
2. Click **"Add custom domain"**
3. Enter your domain name (e.g., `betgold.com`)
4. Update your domain's DNS records as instructed
5. Wait for SSL certificate (automatic, takes a few minutes)

## Auto-Deploy on Push

Netlify automatically deploys when you push to your connected branch:

```bash
git add .
git commit -m "Update something"
git push
```

Netlify will automatically rebuild and redeploy! ⚡

## Troubleshooting

### Build Fails

Check the deploy log in Netlify dashboard. Common issues:
- **Node version**: Verify `netlify.toml` specifies Node 18+
- **Dependencies**: Make sure `package.json` is complete
- **Build command**: Should be `npm install && npm run build`

### 404 Errors on Page Refresh

- Verify `netlify.toml` has the redirect rules
- Should redirect `/*` to `/index.html` with status 200

### Functions Not Working

- Check **Functions** tab in Netlify dashboard for logs
- Verify `netlify/functions/` directory exists
- Check function logs for errors

### Blank Page

- Check browser console (F12) for errors
- Verify build completed successfully
- Check that `dist/` folder was created and published

## Next Steps

1. ✅ **Test all features**: Login, games, wallet, profile
2. ✅ **Test on mobile**: Verify responsive design
3. ✅ **Share the URL**: Get feedback from users
4. 🔧 **Customize**: Update branding, colors, content
5. 🔐 **Add real backend**: Replace mock data with real database
6. 💰 **Integrate payments**: Connect real TON wallet and payment processors

## Support & Resources

- 📖 [Full Deployment Guide](./DEPLOYMENT.md)
- 📚 [Netlify Documentation](https://docs.netlify.com/)
- 🎯 [Netlify Functions Docs](https://docs.netlify.com/functions/overview/)
- 💬 [Netlify Community](https://answers.netlify.com/)

## Success Checklist

- [ ] Repository pushed to GitHub
- [ ] Site connected to Netlify
- [ ] Build completed successfully
- [ ] Frontend URL works (no 404 errors)
- [ ] API health check responds
- [ ] Login page loads correctly
- [ ] Dark theme with gold accents visible
- [ ] Mobile responsive works
- [ ] All pages accessible (Home, Sports, Casino, Wallet, etc.)
- [ ] Test deployment page works (`/test-deployment.html`)

🎉 **Congratulations! Your betting app is live!**

---

**Pro Tip**: Bookmark your Netlify dashboard for easy access to logs, analytics, and settings.
