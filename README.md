# Betting Platform Backend

A complete backend for a betting platform built with NestJS, TypeScript, and PostgreSQL.

## Features

### Core Features
- **User Authentication**: Email/phone/social login with JWT
- **KYC Verification**: ID and selfie upload system
- **Account Management**: User profiles and activity tracking

### Wallet & Payments
- **USDT TON Integration**: Wallet integration (UQDsnXUp0ug1_lY4WSaKGN_PCLNZ_O26VE6EZK30MJpfJUIM)
- **Deposit System**: Pending → Confirmed flow
- **Withdrawal System**: Pending → Approved → Paid (minimum $20)
- **Real-time Balance**: Live balance updates
- **Transaction History**: Complete transaction tracking

### Games & Betting
- **Sports Betting**: Live odds and betting engine
- **Casino Games**: Slots, Roulette, Blackjack
- **Mini-Games**: Crash, Coin Toss, Dice, Spin & Win, Aviator
- **Real Balance Updates**: Instant balance updates for all games
- **Bet Tracking**: Complete betting history

### Additional Features
- **Referral Program**: $5 per referral with $10 min deposit requirement
- **Notifications**: Email, SMS, and push notifications
- **Bonuses**: Welcome, daily login, deposit, referral, promo codes
- **Admin Panel**: Complete admin API for user management and analytics

### Security
- **Data Encryption**: Secure data handling
- **Rate Limiting**: API protection
- **Input Validation**: Comprehensive validation
- **Anti-fraud**: Security measures
- **Secure Transactions**: Protected payment processing

## Tech Stack

- **Backend**: NestJS with TypeScript
- **Database**: PostgreSQL with TypeORM
- **Authentication**: JWT with Passport
- **File Upload**: Multer with Sharp for image processing
- **Notifications**: Bull queues for email/SMS/push
- **Documentation**: Swagger/OpenAPI
- **Validation**: Class-validator and class-transformer

## Prerequisites

- Node.js 16+
- PostgreSQL 12+
- Redis (for Bull queues)
- TON wallet credentials

## Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd betting-backend
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.example .env
# Edit .env with your configuration
```

4. Set up PostgreSQL database:
```bash
# Create database
createdb betting_platform

# Run migrations
npm run migration:run
```

5. Start Redis server:
```bash
redis-server
```

## Environment Variables

Key environment variables to configure:

```env
# Database
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=betting_user
DB_PASSWORD=betting_password
DB_DATABASE=betting_platform

# JWT
JWT_SECRET=your-super-secret-jwt-key
JWT_EXPIRES_IN=7d

# TON/USDT
TON_API_KEY=your-ton-api-key
USDT_CONTRACT_ADDRESS=UQDsnXUp0ug1_lY4WSaKGN_PCLNZ_O26VE6EZK30MJpfJUIM
TON_WALLET_SECRET=your-ton-wallet-secret

# External Services
REDIS_URL=redis://localhost:6379
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-app-password

# OAuth
GOOGLE_CLIENT_ID=your-google-client-id
GOOGLE_CLIENT_SECRET=your-google-client-secret
FACEBOOK_APP_ID=your-facebook-app-id
FACEBOOK_APP_SECRET=your-facebook-app-secret

# Twilio
TWILIO_ACCOUNT_SID=your-twilio-account-sid
TWILIO_AUTH_TOKEN=your-twilio-auth-token
TWILIO_PHONE_NUMBER=your-twilio-phone-number

# App Settings
MIN_WITHDRAWAL=20
REFERRAL_BONUS=5
REFERRAL_MIN_DEPOSIT=10
```

## Running the Application

### Development
```bash
npm run start:dev
```

### Production
```bash
npm run build
npm run start:prod
```

### Testing
```bash
# Run unit tests
npm run test

# Run e2e tests
npm run test:e2e

# Run with coverage
npm run test:cov
```

## API Documentation

Once the application is running, visit:
- Swagger UI: `http://localhost:3000/api/docs`
- Health check: `http://localhost:3000`

## Key Endpoints

### Authentication
- `POST /auth/register` - Register new user
- `POST /auth/login` - User login
- `GET /auth/verify-email` - Verify email address
- `POST /auth/request-password-reset` - Request password reset

### Users
- `GET /users/profile` - Get user profile
- `PATCH /users/profile` - Update user profile

### Wallet
- `GET /wallet/balance` - Get wallet balance
- `POST /wallet/deposit` - Process deposit
- `POST /wallet/withdrawal` - Request withdrawal

### Games
- `GET /games` - Get available games
- `POST /games/slots` - Play slots
- `POST /games/roulette` - Play roulette
- `POST /games/crash` - Play crash game

### Betting
- `GET /betting/events` - Get sport events
- `POST /betting/bet` - Place bet
- `POST /betting/parlay` - Place parlay bet

### Admin
- `GET /admin/dashboard` - Dashboard statistics
- `GET /admin/users` - User management
- `GET /admin/transactions` - Transaction management

## Database Schema

### Core Tables
- `users` - User accounts and profiles
- `wallets` - User wallet balances
- `transactions` - All financial transactions
- `kyc_documents` - KYC verification documents

### Gaming Tables
- `games` - Available casino games
- `game_sessions` - Individual game sessions
- `bets` - Sports betting records
- `sport_events` - Sports events and odds

### Feature Tables
- `notifications` - User notifications
- `referrals` - Referral program data
- `bonuses` - Available bonuses
- `user_bonuses` - User bonus claims

## Security Features

1. **Authentication**
   - JWT-based authentication
   - Social login integration (Google, Facebook)
   - Secure password hashing with bcrypt

2. **Authorization**
   - Role-based access control (User/Admin)
   - Route guards for protected endpoints

3. **Data Protection**
   - Input validation and sanitization
   - SQL injection prevention with TypeORM
   - Rate limiting on API endpoints

4. **Financial Security**
   - Secure transaction processing
   - Withdrawal approval workflow
   - Audit trail for all transactions

## Monitoring and Analytics

- **Dashboard**: Real-time statistics and metrics
- **User Analytics**: Activity tracking and behavior analysis
- **Financial Reports**: Revenue, profit, and transaction analytics
- **Game Analytics**: Performance metrics per game
- **System Health**: Application monitoring and alerting

## Deployment

### Docker
```bash
# Build image
docker build -t betting-backend .

# Run container
docker run -p 3000:3000 --env-file .env betting-backend
```

### Railway Deployment
1. Create a new project in [Railway](https://railway.app/) and connect this repository.
2. Provision the PostgreSQL add-on and note the generated `DATABASE_URL`.
3. (Optional) Provision the Redis add-on for Bull queues so `REDIS_URL` is available.
4. In the Railway project settings, add all required environment variables from `.env.example`.
5. Set the deployment branch to `feat-betting-backend-complete` or merge it into your main branch.
6. Trigger a deployment. Railway will build the service using the provided `Dockerfile`.
7. After the service is live, access `https://<project-id>.up.railway.app/health` for the health check and `https://<project-id>.up.railway.app/api/docs` for Swagger.

### Production Considerations
- Use HTTPS in production
- Configure proper CORS settings
- Set up database connection pooling
- Configure reverse proxy (nginx)
- Set up monitoring and logging
- Regular database backups

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For support and questions, please contact the development team.
