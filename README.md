# Gaming Platform - Next.js Frontend

A modern gaming platform frontend built with Next.js 14, featuring sports betting, casino games, and mini-games with a dark theme and gold accents.

## Features

- **Modern Tech Stack**: Next.js 14, TypeScript, Tailwind CSS
- **Responsive Design**: Mobile-first approach with smooth animations
- **Dark Theme**: Elegant dark theme with gold accent colors
- **Core Pages**: Home, Sports, Casino, Mini-Games, Wallet, Notifications, Profile, Support
- **Interactive Components**: Navigation, cards, buttons with hover effects
- **Smooth Animations**: Fade-in, slide-up, and pulse animations

## Pages

### Home
- Hero section with call-to-action buttons
- Platform statistics
- Game categories showcase
- Recent activity feed

### Sports
- Live matches with real-time scores
- Upcoming matches with odds
- Popular bets section
- Multi-sport coverage

### Casino
- Live casino games with dealers
- Popular casino games
- Jackpot banner
- Game statistics and RTP info

### Mini-Games
- Quick instant-win games
- Live gaming sessions
- Top winners leaderboard
- Game difficulty levels

### Wallet
- Balance overview (total, available, bonus)
- Transaction history
- Payment methods
- Quick deposit/withdrawal

### Notifications
- Notification center with categories
- Notification preferences
- Quick actions
- Unread counter

### Profile
- User profile management
- Gaming statistics
- Achievements system
- Quick settings

### Support
- Multiple contact options
- FAQ section
- Knowledge base
- Contact form

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Build & Deploy

```bash
# Build for production
npm run build

# Start production server
npm start
```

## Tech Stack

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS with custom theme
- **Icons**: Lucide React
- **Animations**: Custom CSS animations

## Design System

### Colors
- **Dark Background**: #0a0a0a
- **Dark Surface**: #1a1a1a
- **Dark Card**: #2a2a2a
- **Gold Primary**: #FFD700
- **Gold Secondary**: #FFA500
- **Gold Accent**: #FF8C00

### Components
- **Buttons**: Primary (gold gradient), Secondary (gold outline)
- **Cards**: Dark surface with hover effects
- **Navigation**: Sidebar with active states
- **Forms**: Dark inputs with gold focus

### Animations
- **Fade In**: Smooth opacity transition
- **Slide Up**: Vertical entrance animation
- **Pulse Gold**: Glowing gold effect
- **Hover Effects**: Scale and color transitions

## Project Structure

```
├── app/                    # Next.js app directory
│   ├── globals.css         # Global styles
│   ├── layout.tsx          # Root layout
│   ├── page.tsx            # Home page
│   ├── sports/             # Sports page
│   ├── casino/             # Casino page
│   ├── mini-games/         # Mini-games page
│   ├── wallet/             # Wallet page
│   ├── notifications/      # Notifications page
│   ├── profile/            # Profile page
│   └── support/            # Support page
├── components/             # Reusable components
│   └── Layout.tsx          # Main layout component
├── public/                 # Static assets
└── tailwind.config.js     # Tailwind configuration
```

## Features Implemented

✅ Project structure and configuration
✅ Core pages with content
✅ Responsive layout component
✅ Dark theme with gold accents
✅ Smooth animations and navigation
✅ Mobile-first responsive design
✅ Routing and navigation between pages
✅ Interactive components
✅ Professional UI/UX design

## Future Enhancements

- User authentication
- Real-time data integration
- State management (Redux/Zustand)
- API integration
- Form validation
- Loading states
- Error handling
- SEO optimization
- Performance optimization