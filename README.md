# Gaming Platform - Full Stack Application

A comprehensive gaming platform built with modern web technologies, featuring user authentication, wallet management, casino and betting games, referral programs, and admin management.

## Project Structure

```
.
├── api/                 # NestJS Backend API
│   ├── src/
│   │   ├── auth/       # Authentication module (JWT, Login, Register)
│   │   ├── users/      # User management
│   │   ├── wallets/    # Wallet and transaction management
│   │   ├── games/      # Game and betting management
│   │   ├── referrals/  # Referral program management
│   │   ├── admin/      # Admin management and audit logging
│   │   ├── entities/   # TypeORM entities
│   │   ├── dtos/       # Data Transfer Objects
│   │   ├── common/     # Shared utilities, filters, guards
│   │   ├── config/     # Configuration files
│   │   └── main.ts     # Application entry point
│   ├── test/           # E2E tests
│   ├── package.json
│   ├── tsconfig.json
│   └── .env.example
├── .gitignore
└── README.md
```

## Backend Features

### 1. User Management
- User registration with email and username
- Secure password hashing with bcryptjs
- User profile management
- User status tracking (active, inactive, suspended, banned)
- Experience and level system

### 2. Authentication & Authorization
- JWT-based token authentication
- Login/logout functionality
- Role-based access control (Admin, Super Admin, Moderator)
- Protected endpoints with JWT guards
- Admin-specific role-based guards

### 3. Wallet System
- Create wallet on user registration
- Deposit and withdrawal functionality
- Real-time balance tracking
- Transaction history with filtering
- Support for multiple transaction types (deposit, withdrawal, bet, win, referral bonus, admin adjustment)

### 4. Game Management
- Create and manage games (Casino, Betting, Mini-games, Tournaments)
- Betting system with min/max bet limits
- House edge and RTP (Return to Player) configuration
- Betting history tracking
- Game statistics and analytics
- Support for multiple multipliers and game data

### 5. Referral Program
- Generate unique referral codes for users
- Apply referral codes during registration or later
- Track referral statistics and commissions
- Automatic bonus distribution on referred user bets
- Referral leaderboards
- Commission percentage tracking

### 6. Admin Management
- Admin user creation and management
- Three role levels: Super Admin, Admin, Moderator
- Permission-based access control
- User suspension and banning
- Wallet adjustments (add/subtract balance)
- Comprehensive audit logging
- IP address tracking for admin actions
- 2FA preparation (database fields ready)

### 7. Error Handling & Validation
- Global exception filters for consistent error responses
- Request validation with class-validator
- Input sanitization and whitelisting
- Type-safe validation with DTOs
- Detailed error messages for debugging

### 8. Database Design
- PostgreSQL with TypeORM ORM
- Comprehensive entity relationships
- Proper indexing and constraints
- Cascading deletes where appropriate
- UUID primary keys for security
- Timestamps (createdAt, updatedAt) on all entities

## Getting Started

### Prerequisites
- Node.js 18 or higher
- npm or yarn
- PostgreSQL 12 or higher

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd gaming-platform
```

2. Navigate to API directory:
```bash
cd api
```

3. Install dependencies:
```bash
npm install
```

4. Create environment file:
```bash
cp .env.example .env
```

5. Update `.env` with your database credentials:
```
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=postgres
DB_PASSWORD=your_password
DB_NAME=gaming_platform
```

6. Create database:
```bash
createdb gaming_platform
```

7. Run application:
```bash
npm run start:dev
```

The API will be available at `http://localhost:3000`

## API Documentation

Comprehensive API documentation is available in [API_DOCUMENTATION.md](./api/API_DOCUMENTATION.md)

### Quick API Examples

#### Register a new user:
```bash
curl -X POST http://localhost:3000/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "user@example.com",
    "username": "john_doe",
    "password": "securepassword123",
    "firstName": "John",
    "lastName": "Doe"
  }'
```

#### Login:
```bash
curl -X POST http://localhost:3000/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "identifier": "user@example.com",
    "password": "securepassword123"
  }'
```

#### Get user profile (requires JWT):
```bash
curl -X GET http://localhost:3000/users/me \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

## Database Setup

### Entity Relationships

```
User (1) ------- (1) Wallet
User (1) ------- (*) BettingHistory
User (1) ------- (*) Referral
User (1) ------- (*) Transaction (via Wallet)

Game (1) ------- (*) BettingHistory

Wallet (1) ------- (*) Transaction

Referral (*) --- (1) User (referrer)

Admin (1) ------- (*) AdminAuditLog
```

## Environment Variables

```
# Application
PORT=3000
NODE_ENV=development

# Database
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=postgres
DB_PASSWORD=postgres
DB_NAME=gaming_platform
DB_SYNCHRONIZE=false
DB_LOGGING=false
DB_MIGRATIONS_RUN=false

# JWT
JWT_SECRET=your-secret-key-change-in-production
JWT_EXPIRATION=24h
```

## Available Scripts

```bash
# Development
npm run start:dev        # Run with hot reload

# Production
npm run build           # Build the application
npm run start:prod      # Start production build

# Database
npm run migration:run   # Run pending migrations
npm run migration:revert # Revert last migration

# Quality
npm run lint           # Run ESLint
npm run format         # Format code with Prettier
npm test               # Run tests
npm run test:e2e       # Run E2E tests
```

## Security Best Practices

1. **Secrets Management**: All sensitive data is managed via environment variables
2. **Password Hashing**: bcryptjs with salt rounds of 10
3. **JWT Security**: Tokens expire after 24 hours (configurable)
4. **Input Validation**: All inputs validated using class-validator
5. **CORS**: Enabled and configurable
6. **Admin Audit Logging**: All admin actions are logged with IP addresses
7. **Role-Based Access Control**: Granular permission system
8. **Database Security**: Parameterized queries prevent SQL injection
9. **User Status Tracking**: Accounts can be suspended or banned
10. **Wallet Freezing**: Wallets can be frozen to prevent unauthorized transactions

## Performance Considerations

- Lazy loading of relationships where appropriate
- Pagination on all list endpoints
- Indexed database queries
- Connection pooling with TypeORM
- Efficient transaction processing
- Optimized referral commission calculations

## Testing

Unit tests and E2E tests are configured. Run with:
```bash
npm test
npm run test:e2e
```

## Future Enhancements

- [ ] WebSocket support for real-time updates
- [ ] Email notifications
- [ ] SMS 2FA
- [ ] Payment gateway integration (Stripe, PayPal)
- [ ] GraphQL API
- [ ] Advanced fraud detection
- [ ] ML-based player profiling
- [ ] Tournament management system
- [ ] Live leaderboards
- [ ] Game streaming integration
- [ ] Mobile app backend optimization
- [ ] Rate limiting and DDoS protection

## Contributing

Please follow the existing code style and patterns. Run linting and tests before submitting PRs.

## License

UNLICENSED - Internal use only

## Support

For questions or issues, please contact the development team.

## Changelog

### v1.0.0 (Initial Release)
- Complete NestJS backend setup
- User authentication and management
- Wallet and transaction system
- Game and betting management
- Referral program with leaderboards
- Admin management with audit logging
- Role-based access control
- Comprehensive error handling
- PostgreSQL database integration with TypeORM
