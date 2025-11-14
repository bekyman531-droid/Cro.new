# Backend Base

Secure, extensible NestJS foundation for backend services with Prisma ORM, PostgreSQL, and comprehensive middleware.

## Features

- **NestJS Framework** - Modern TypeScript backend framework
- **Prisma ORM** - Type-safe database access with PostgreSQL
- **Authentication** - JWT-based auth with guards
- **API Documentation** - Swagger docs with basic auth protection
- **Global Middleware** - Helmet, CORS, compression, rate limiting, logging
- **Error Handling** - Global exception filters with structured logging
- **Health Checks** - Application and database readiness endpoints
- **Validation** - Global validation pipes with class-validator
- **Module Structure** - Organized modules for Auth, Users, Wallet, Betting, Games, Admin, Notifications, Support

## Quick Start

### Prerequisites

- Node.js (18+)
- PostgreSQL
- npm or yarn

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. Set up environment variables:
   ```bash
   cp .env.example .env
   # Edit .env with your database URL and other settings
   ```

4. Set up the database:
   ```bash
   npx prisma migrate dev
   npx prisma generate
   ```

5. Start the development server:
   ```bash
   npm run start:dev
   ```

## API Documentation

- **Swagger UI**: `http://localhost:3000/api-docs`
  - Basic Auth credentials: `admin:admin123` (configure in .env)
- **Health Check**: `http://localhost:3000/health`
- **API Base URL**: `http://localhost:3000/api/v1`

## Project Structure

```
src/
├── auth/                 # Authentication module
├── admin/                # Admin module (protected)
├── users/                # User management
├── wallet/               # Wallet and transactions
├── betting/              # Betting functionality
├── games/                # Games management
├── notifications/        # Notifications system
├── support/              # Support tickets
├── health/               # Health check endpoints
├── database/             # Database service and repositories
├── config/               # Configuration modules
└── common/               # Shared utilities and middleware
    ├── decorators/
    ├── filters/
    ├── guards/
    ├── interceptors/
    ├── middlewares/
    ├── pipes/
    └── utils/
```

## Environment Variables

See `.env.example` for all available configuration options:

- `DATABASE_URL` - PostgreSQL connection string
- `JWT_SECRET` - JWT signing secret
- `ADMIN_USER` / `ADMIN_PASSWORD` - Swagger basic auth
- `PORT` - Server port (default: 3000)
- `API_PREFIX` - API version prefix (default: api/v1)

## Available Scripts

- `npm run start:dev` - Start development server with hot reload
- `npm run build` - Build for production
- `npm run start:prod` - Start production server
- `npm run test` - Run tests
- `npm run lint` - Run ESLint
- `npm run prisma:migrate` - Run database migrations
- `npm run prisma:studio` - Open Prisma Studio
- `npm run prisma:generate` - Generate Prisma client

## Database Schema

The application includes models for:
- Users (authentication and profile)
- Wallets (balance management)
- Wallet Transactions (transaction history)
- Games (game management)
- Bets (betting records)
- Notifications (user notifications)
- Support Tickets (customer support)

## Security Features

- **Helmet** - Security headers
- **CORS** - Cross-origin resource sharing
- **Rate Limiting** - Request throttling
- **Input Validation** - Request DTO validation
- **JWT Authentication** - Token-based auth
- **Basic Auth** - Admin endpoints protection

## Logging

Structured logging with Pino:
- Request/response logging
- Error tracking
- Performance metrics

## Development

All modules are set up as empty shells with basic controllers and services, ready for feature implementation. Each module follows NestJS best practices with proper separation of concerns.

## License

ISC