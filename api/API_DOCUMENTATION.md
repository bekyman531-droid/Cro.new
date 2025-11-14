# Gaming Platform API Documentation

## Overview

This is a comprehensive NestJS backend API for a gaming platform with support for user authentication, wallet management, betting/casino games, referral programs, and admin management.

## Features

- **User Authentication**: JWT-based authentication with register and login endpoints
- **Wallet Management**: Deposit, withdrawal, and transaction tracking
- **Game Management**: Support for casino games, betting, mini-games, and tournaments
- **Betting System**: Place bets, track history, and process results
- **Referral Program**: Referral codes, bonus tracking, and leaderboards
- **Admin Management**: Admin users with role-based access control (RBAC)
- **Audit Logging**: Track all admin actions for compliance
- **Error Handling**: Comprehensive error handling and validation
- **Database**: PostgreSQL with TypeORM ORM

## Tech Stack

- **Framework**: NestJS 11
- **Database**: PostgreSQL with TypeORM
- **Authentication**: JWT with Passport
- **Validation**: Class Validator
- **Documentation**: Swagger (optional)

## API Endpoints

### Authentication

#### Register
- **POST** `/auth/register`
- **Body**:
  ```json
  {
    "email": "user@example.com",
    "username": "username",
    "password": "password123",
    "firstName": "John",
    "lastName": "Doe",
    "referralCode": "OPTIONAL_CODE"
  }
  ```

#### Login
- **POST** `/auth/login`
- **Body**:
  ```json
  {
    "identifier": "user@example.com or username",
    "password": "password123"
  }
  ```

#### Get Current User Profile
- **GET** `/auth/me` (Requires JWT)

### Users

#### Get User Profile
- **GET** `/users/me` (Requires JWT)
- **Returns**: User profile with wallet information

#### Get User by ID
- **GET** `/users/:id`

#### Update User Profile
- **PUT** `/users/me` (Requires JWT)
- **Body**:
  ```json
  {
    "firstName": "John",
    "lastName": "Doe",
    "email": "newemail@example.com"
  }
  ```

#### Get All Users (Paginated)
- **GET** `/users?limit=10&offset=0`

### Wallets

#### Get Wallet
- **GET** `/wallets` (Requires JWT)

#### Deposit
- **POST** `/wallets/deposit` (Requires JWT)
- **Body**:
  ```json
  {
    "amount": 100.00,
    "paymentMethod": "credit_card"
  }
  ```

#### Withdraw
- **POST** `/wallets/withdraw` (Requires JWT)
- **Body**:
  ```json
  {
    "amount": 50.00,
    "withdrawalMethod": "bank_transfer"
  }
  ```

#### Get Transaction History
- **GET** `/wallets/transactions?type=bet&status=completed&limit=20&offset=0` (Requires JWT)

### Games

#### Get All Games
- **GET** `/games?category=casino&limit=20&offset=0`

#### Get Game by ID
- **GET** `/games/:id`

#### Get Game Statistics
- **GET** `/games/:id/statistics`

#### Create Game (Admin/Super Admin)
- **POST** `/games` (Requires JWT + Admin role)
- **Body**:
  ```json
  {
    "name": "Slots Machine",
    "description": "Classic slots game",
    "category": "casino",
    "imageUrl": "https://example.com/image.png",
    "minBet": 1.00,
    "maxBet": 1000.00,
    "houseEdge": 5.00,
    "rtp": 95
  }
  ```

#### Update Game (Admin/Super Admin)
- **PUT** `/games/:id` (Requires JWT + Admin role)

#### Place Bet
- **POST** `/games/:id/bet` (Requires JWT)
- **Body**:
  ```json
  {
    "betAmount": 50.00,
    "multiplier": 2,
    "gameData": "{}"
  }
  ```

#### Process Bet Result (Admin/Super Admin)
- **POST** `/games/:id/bet-result` (Requires JWT + Admin role)
- **Body**:
  ```json
  {
    "won": true,
    "winAmount": 100.00,
    "multiplier": 2,
    "gameData": "{}"
  }
  ```

#### Get User Betting History
- **GET** `/games/user/history?gameId=optional&limit=20&offset=0` (Requires JWT)

### Referrals

#### Get My Referrals
- **GET** `/referrals/my-referrals?limit=20&offset=0` (Requires JWT)

#### Get Referral Stats
- **GET** `/referrals/my-stats` (Requires JWT)

#### Apply Referral Code
- **POST** `/referrals/apply-code` (Requires JWT)
- **Body**:
  ```json
  {
    "referralCode": "ABC12345"
  }
  ```

#### Get Referral Leaderboard
- **GET** `/referrals/leaderboard?limit=100&offset=0`

### Admin Management

#### Admin Login
- **POST** `/admin/login`
- **Body**:
  ```json
  {
    "identifier": "admin@example.com or username",
    "password": "password123"
  }
  ```

#### Create Admin (Super Admin Only)
- **POST** `/admin/create` (Requires JWT + Super Admin role)
- **Body**:
  ```json
  {
    "email": "newadmin@example.com",
    "username": "newadmin",
    "password": "password123",
    "firstName": "Jane",
    "lastName": "Smith",
    "role": "admin",
    "permissions": ["user_management", "game_management"]
  }
  ```

#### Get All Admins
- **GET** `/admin?limit=20&offset=0` (Requires JWT + Admin role)

#### Get Admin by ID
- **GET** `/admin/:id` (Requires JWT)

#### Update Admin (Super Admin Only)
- **PUT** `/admin/:id` (Requires JWT + Super Admin role)

#### Suspend User (Admin/Super Admin)
- **POST** `/admin/users/:userId/suspend` (Requires JWT + Admin role)
- **Body**:
  ```json
  {
    "reason": "Suspicious activity detected"
  }
  ```

#### Ban User (Super Admin Only)
- **POST** `/admin/users/:userId/ban` (Requires JWT + Super Admin role)
- **Body**:
  ```json
  {
    "reason": "Violation of terms",
    "banDurationDays": 30
  }
  ```

#### Adjust User Wallet (Admin/Super Admin)
- **POST** `/admin/users/wallet/adjust` (Requires JWT + Admin role)
- **Body**:
  ```json
  {
    "userId": "user-id",
    "type": "add",
    "amount": "100.00",
    "reason": "Bonus adjustment"
  }
  ```

#### Get Audit Logs
- **GET** `/admin/audit-logs?limit=50&offset=0` (Requires JWT + Admin role)

#### Get User Audit Logs
- **GET** `/admin/audit-logs/:userId?limit=50&offset=0` (Requires JWT + Admin role)

## Database Models

### User
- id (UUID)
- email (unique)
- username (unique)
- password (hashed)
- firstName, lastName
- status (active, inactive, suspended, banned)
- emailVerified
- lastLogin
- referralCode (unique)
- referredById
- totalEarnings
- level, experience
- createdAt, updatedAt

### Wallet
- id (UUID)
- userId (foreign key)
- balance
- totalDeposits, totalWithdrawals
- totalWinnings, totalLosses
- bonusBalance
- transactionCount
- status (active, frozen, disabled)
- createdAt, updatedAt

### Transaction
- id (UUID)
- walletId (foreign key)
- type (deposit, withdrawal, bet, win, referral_bonus, admin_adjust, refund)
- amount
- balanceBefore, balanceAfter
- description, referenceId
- status (pending, completed, failed, cancelled)
- createdAt, updatedAt

### Game
- id (UUID)
- name
- description
- category (casino, betting, mini-game, tournament)
- imageUrl
- minBet, maxBet
- houseEdge (RTP - Return to Player)
- totalPlays, totalBetAmount, totalPayoutAmount
- isActive
- rtp
- createdAt, updatedAt

### BettingHistory
- id (UUID)
- userId, gameId (foreign keys)
- betAmount
- winAmount, payout
- result (pending, won, lost, cancelled)
- multiplier
- gameData (JSON)
- createdAt, updatedAt

### Referral
- id (UUID)
- referrerId, referredUserId (foreign keys)
- bonusEarned
- referredUserBets
- referredUserTotalBetAmount
- status (active, inactive, revoked)
- commissionPercentage
- createdAt, updatedAt

### Admin
- id (UUID)
- email (unique), username (unique)
- password (hashed)
- firstName, lastName
- role (super_admin, admin, moderator)
- permissions (array)
- status (active, inactive, suspended)
- lastLogin
- twoFactorEnabled, twoFactorSecret
- createdAt, updatedAt

### AdminAuditLog
- id (UUID)
- adminId (foreign key)
- action
- details, changes
- targetUserId, targetResourceId
- ipAddress
- createdAt

## Setup Instructions

### Prerequisites
- Node.js 18+
- PostgreSQL 12+
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Create `.env` file from `.env.example`:
```bash
cp .env.example .env
```

3. Update `.env` with your database configuration:
```
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=postgres
DB_PASSWORD=your_password
DB_NAME=gaming_platform
```

4. Run database migrations:
```bash
npm run migration:run
```

### Development

Start development server:
```bash
npm run start:dev
```

### Production

Build:
```bash
npm run build
```

Start:
```bash
npm run start:prod
```

## Authentication

The API uses JWT (JSON Web Tokens) for authentication. Include the token in the `Authorization` header:

```
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

## Error Handling

The API returns consistent error responses:

```json
{
  "statusCode": 400,
  "timestamp": "2024-01-15T10:30:00.000Z",
  "message": "Error message here",
  "error": "Bad Request"
}
```

## Validation

All request bodies are validated using class-validator. Invalid requests return a 400 status with detailed validation errors.

## Rate Limiting

Consider implementing rate limiting in production using packages like `@nestjs/throttler`.

## Security Considerations

1. Change `JWT_SECRET` in production
2. Use HTTPS in production
3. Enable CORS properly based on your frontend domain
4. Implement rate limiting
5. Use environment variables for sensitive data
6. Enable database password hashing (bcryptjs is already integrated)
7. Consider implementing 2FA for admin accounts
8. Regular security audits and updates

## Future Enhancements

- WebSocket support for real-time betting
- Email notifications
- SMS two-factor authentication
- Advanced fraud detection
- Machine learning for player analysis
- API documentation with Swagger
- GraphQL support
- Payment gateway integration
- More comprehensive game types
- Live leaderboards
- Tournament management system

## Support

For issues or questions, please contact the development team.
