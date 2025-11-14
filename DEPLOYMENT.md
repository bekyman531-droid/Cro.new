# BetGold Deployment Guide

## Deployed URLs

### Frontend & Backend (Netlify)
- **Live URL**: Will be available after deployment (e.g., `https://betgold.netlify.app`)
- **API URL**: Same domain with `/.netlify/functions` prefix

## Quick Deploy to Netlify

### Option 1: Netlify CLI (Recommended)

1. Install Netlify CLI:
```bash
npm install -g netlify-cli
```

2. Login to Netlify:
```bash
netlify login
```

3. Initialize and deploy:
```bash
netlify init
```

4. Follow the prompts:
   - Create & configure a new site
   - Build command: `npm install && npm run build`
   - Publish directory: `dist`
   - Functions directory: `netlify/functions`

5. Deploy:
```bash
netlify deploy --prod
```

### Option 2: GitHub Integration (Easiest)

1. Push this repository to GitHub
2. Go to [Netlify](https://app.netlify.com)
3. Click "Add new site" → "Import an existing project"
4. Connect to GitHub and select this repository
5. Configure build settings:
   - Build command: `npm install && npm run build`
   - Publish directory: `dist`
   - Functions directory: `netlify/functions`
6. Click "Deploy site"

### Option 3: Drag & Drop

1. Build the project locally:
```bash
npm install
npm run build
```

2. Go to [Netlify Drop](https://app.netlify.com/drop)
3. Drag and drop the `dist` folder

Note: This option won't include the API functions.

## Environment Variables

Add these environment variables in Netlify dashboard (Site settings → Environment variables):

```
VITE_API_URL=/.netlify/functions
VITE_TON_WALLET_ADDRESS=your_ton_wallet_address
VITE_TON_NETWORK=testnet
VITE_TON_API_KEY=your_ton_api_key
VITE_APP_NAME=BetGold
VITE_APP_URL=https://your-site.netlify.app
```

## Testing the Deployment

Once deployed, test these features:

### 1. Frontend Access
- Visit your Netlify URL
- You should see the login page
- Dark theme with gold accents should be visible
- Navigation should work smoothly

### 2. API Health Check
Visit: `https://your-site.netlify.app/.netlify/functions/health`

You should see:
```json
{
  "status": "ok",
  "message": "BetGold API is running",
  "timestamp": "...",
  "version": "1.0.0"
}
```

### 3. Authentication
- Try logging in with any email/password
- Admin access: `admin@betgold.com` with any password
- Regular user: any email/password combination

### 4. User Journey
1. **Login** - Should see dashboard
2. **Home Page** - Overview with quick actions
3. **Sports** - Betting interface with odds
4. **Casino** - Game selection (Slots, Roulette, Blackjack)
5. **Mini Games** - Crash, Dice, Coin Toss, etc.
6. **Wallet** - Deposit/withdraw interface
7. **Profile** - User settings and info
8. **Support** - Help and chat interface

### 5. Mobile Responsiveness
- Test on mobile device or browser dev tools
- All pages should be responsive
- Navigation should work on mobile

## Features Included

### Frontend Features
✅ Complete betting interface
✅ Dark theme with gold accents
✅ Responsive design
✅ All pages (Home, Sports, Casino, Mini Games, Wallet, Profile, Support, Admin)
✅ Mock authentication system
✅ User session management

### API Features (Serverless Functions)
✅ Health check endpoint
✅ Authentication endpoints (login, register, social login)
✅ Wallet endpoints (deposit, withdraw, transactions)
✅ CORS enabled
✅ Mock data responses

## Custom Domain (Optional)

1. Go to Site settings → Domain management
2. Add custom domain
3. Update DNS records as instructed
4. Wait for SSL certificate provisioning

## Monitoring

- **Analytics**: Available in Netlify dashboard
- **Function logs**: Site settings → Functions
- **Deploy logs**: Deploys tab

## Troubleshooting

### Build Fails
- Check build logs in Netlify dashboard
- Ensure all dependencies are in package.json
- Verify Node version (should be 18+)

### 404 Errors
- Verify netlify.toml redirects are configured
- Check that publish directory is set to `dist`

### API Not Working
- Verify functions directory is set correctly
- Check function logs for errors
- Ensure CORS headers are present

### Blank Page
- Check browser console for errors
- Verify environment variables are set
- Check that build completed successfully

## Next Steps

1. **Database Integration**: Replace mock data with real database (PostgreSQL, MongoDB, etc.)
2. **Real Payment Processing**: Integrate TON wallet and payment providers
3. **Real-time Features**: Add WebSocket support for live updates
4. **Enhanced Security**: Implement proper JWT authentication
5. **Admin Features**: Connect to real user management system

## Support

For issues or questions:
- Check Netlify status: https://www.netlifystatus.com/
- Netlify docs: https://docs.netlify.com/
- GitHub Issues: [Your repo issues page]
