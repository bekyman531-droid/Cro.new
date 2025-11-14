# BetGold - Premium Betting Platform

A complete, modern betting platform frontend built with React, TypeScript, and TailwindCSS.

## Features

### 🏠 Pages
- **Home**: Dashboard with overview, quick actions, live events, and promotions
- **Sports Betting**: Live odds, bet slip, multiple sports categories
- **Casino**: Slots, Roulette, Blackjack with realistic game simulations
- **Mini Games**: Crash, Coin Toss, Dice, Spin & Win, Aviator
- **Wallet**: Deposit, withdrawal, transaction history
- **Notifications**: Real-time alerts and updates
- **Profile**: Account settings, KYC verification, activity history
- **Support**: Live chat, FAQ, ticket system
- **Admin Dashboard**: User management, KYC approvals, analytics

### 🎨 Design
- Dark theme with gold accents
- Responsive mobile-first design
- Smooth animations and transitions
- Clean, modern UI with easy navigation

### 🔐 Authentication
- Email/phone login
- Social media login (Google, Facebook, Twitter)
- User registration with referral code support
- Secure session management with local storage

### 💰 Wallet Features
- Multiple payment methods (Card, Bank, Crypto, E-Wallet)
- Instant deposits
- Fast withdrawals
- Transaction history
- Balance tracking

### 🎮 Gaming Features
- Sports betting with live odds
- Casino games with realistic mechanics
- Mini games with instant results
- Bet slip management
- Real-time balance updates

### 👤 User Features
- Profile management
- KYC verification
- Activity history
- Referral system
- Notification system

### 🛡️ Admin Features
- User management
- KYC approval system
- Analytics dashboard
- Platform settings
- Revenue tracking

## Tech Stack

- **React 19** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool
- **TailwindCSS 4** - Styling
- **React Router** - Navigation

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) to view it in the browser.

### Build

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## Project Structure

```
src/
├── components/       # Reusable components
│   └── Layout.tsx   # Main layout with navigation
├── context/         # React context providers
│   └── AuthContext.tsx
├── pages/           # Page components
│   ├── Home.tsx
│   ├── Sports.tsx
│   ├── Casino.tsx
│   ├── MiniGames.tsx
│   ├── Wallet.tsx
│   ├── Notifications.tsx
│   ├── Profile.tsx
│   ├── Support.tsx
│   ├── Admin.tsx
│   ├── Login.tsx
│   └── Register.tsx
├── types/           # TypeScript type definitions
│   └── index.ts
├── App.tsx          # Main app component with routing
├── main.tsx         # Entry point
└── index.css        # Global styles
```

## Default Login

For testing, you can login with any email/password combination. The app uses mock authentication.

### Admin Access
- Email: `admin@betgold.com`
- Password: any password (mock auth)

### Regular User
- Email: any email
- Password: any password (mock auth)

## Features Implementation

### Authentication
- Mock authentication system with local storage
- Support for email, phone, and social login
- Protected routes with role-based access

### Games
- All games use mock logic for demonstration
- Real-time balance updates
- Win/loss animations and notifications

### Wallet
- Mock payment processing
- Transaction history tracking
- Multiple payment method support

### Admin
- User management interface
- KYC approval workflow
- Analytics visualization
- Platform settings

## Customization

### Colors
Edit `tailwind.config.js` to customize the color scheme:
- `dark-bg`: Main background color
- `dark-card`: Card background color
- `gold`: Primary accent color

### API Integration
Replace mock data in:
- `src/context/AuthContext.tsx` - Authentication
- Individual page components - API calls for data

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

MIT
