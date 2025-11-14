# Complete Setup Guide

This guide will walk you through setting up the Gaming Platform from scratch.

## Prerequisites

- **Node.js**: v18 or higher ([Download](https://nodejs.org/))
- **npm**: v9 or higher (comes with Node.js)
- **PostgreSQL**: v12 or higher ([Download](https://www.postgresql.org/))
- **Git**: For version control
- **Docker & Docker Compose** (optional, for containerized setup)

## Quick Start with Docker (Recommended)

### 1. Clone the Repository
```bash
git clone <repository-url>
cd gaming-platform
```

### 2. Run with Docker Compose
```bash
docker-compose up -d
```

The API will be available at `http://localhost:3000`

### 3. Test the API
```bash
curl http://localhost:3000
```

### 4. View Logs
```bash
docker-compose logs -f api
```

### 5. Stop Services
```bash
docker-compose down
```

---

## Manual Setup (For Development)

### Step 1: Prerequisites Setup

#### Install Node.js
```bash
# macOS with Homebrew
brew install node

# Ubuntu/Debian
sudo apt-get install nodejs npm

# Windows: Download from https://nodejs.org/
```

#### Install PostgreSQL
```bash
# macOS
brew install postgresql

# Ubuntu/Debian
sudo apt-get install postgresql postgresql-contrib

# Windows: Download from https://www.postgresql.org/download/windows/

# Start PostgreSQL service
# macOS: brew services start postgresql
# Ubuntu: sudo systemctl start postgresql
# Windows: Use pgAdmin or Services
```

### Step 2: Clone Repository
```bash
git clone <repository-url>
cd gaming-platform
```

### Step 3: Setup Backend (API)

```bash
# Navigate to API directory
cd api

# Install dependencies
npm install

# Copy environment template
cp .env.example .env

# Edit .env with your database credentials
# Linux/macOS:
nano .env

# Windows:
notepad .env
```

### Step 4: Configure Environment Variables

Update `api/.env`:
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
JWT_SECRET=dev-secret-key-change-in-production
JWT_EXPIRATION=24h
```

### Step 5: Create Database

#### Using psql (PostgreSQL command line)
```bash
# Connect to PostgreSQL
psql -U postgres

# Create database
CREATE DATABASE gaming_platform;

# Create user (optional, if not using default postgres)
CREATE USER gaming_user WITH PASSWORD 'secure_password';
ALTER ROLE gaming_user SET client_encoding TO 'utf8';
ALTER ROLE gaming_user SET default_transaction_isolation TO 'read committed';
ALTER ROLE gaming_user SET default_transaction_deferrable TO on;
ALTER ROLE gaming_user SET timezone TO 'UTC';
GRANT ALL PRIVILEGES ON DATABASE gaming_platform TO gaming_user;

# Exit psql
\q
```

#### Using pgAdmin (GUI)
1. Open pgAdmin
2. Connect to your PostgreSQL server
3. Right-click "Databases" → "Create" → "Database"
4. Name: `gaming_platform`
5. Click "Save"

### Step 6: Initialize Database Schema

```bash
cd api

# Run migrations
npm run migration:run

# Verify tables were created
npm run typeorm migration:show
```

### Step 7: Start Development Server

```bash
# From api directory
npm run start:dev
```

You should see:
```
[Nest] 12345 - 01/15/2024, 10:30:00 AM     LOG [NestFactory] Starting Nest application...
[Nest] 12345 - 01/15/2024, 10:30:01 AM     LOG [InstanceLoader] AuthModule dependencies initialized
...
[Nest] 12345 - 01/15/2024, 10:30:02 AM     LOG [NestApplication] Nest application successfully started
Application is running on: http://localhost:3000
```

### Step 8: Test the API

```bash
# Health check
curl http://localhost:3000/health

# Expected response:
# {"status":"ok","timestamp":"2024-01-15T10:30:00.000Z","uptime":2.345}
```

---

## First Steps After Setup

### 1. Create a Test User (Register)

```bash
curl -X POST http://localhost:3000/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "username": "testuser",
    "password": "TestPassword123!",
    "firstName": "Test",
    "lastName": "User"
  }'
```

Expected response:
```json
{
  "id": "uuid-here",
  "email": "test@example.com",
  "username": "testuser",
  "accessToken": "jwt-token-here"
}
```

### 2. Login

```bash
curl -X POST http://localhost:3000/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "identifier": "test@example.com",
    "password": "TestPassword123!"
  }'
```

### 3. Get User Profile (use the JWT token)

```bash
curl -X GET http://localhost:3000/users/me \
  -H "Authorization: Bearer <your-jwt-token>"
```

### 4. Create a Test Game (Admin action, requires login)

First, create an admin account. Connect to your database and insert directly:

```bash
psql gaming_platform postgres
```

```sql
-- Create an admin user (password: admin123 - hashed)
INSERT INTO admins (
  id, email, username, password, role, status, "createdAt", "updatedAt"
) VALUES (
  'admin-uuid-here',
  'admin@example.com',
  'admin',
  '$2b$10$...hash-here...',
  'super_admin',
  'active',
  NOW(),
  NOW()
);
```

Or use the API:
```bash
# Admin login
curl -X POST http://localhost:3000/admin/login \
  -H "Content-Type: application/json" \
  -d '{
    "identifier": "admin",
    "password": "admin123"
  }'

# Create a game
curl -X POST http://localhost:3000/games \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <admin-jwt-token>" \
  -d '{
    "name": "Slots Machine",
    "description": "Classic slots game",
    "category": "casino",
    "minBet": 1.00,
    "maxBet": 1000.00,
    "houseEdge": 5.00,
    "rtp": 95
  }'
```

---

## Directory Structure

```
gaming-platform/
├── api/                      # NestJS Backend
│   ├── src/
│   │   ├── auth/            # Authentication
│   │   ├── users/           # User management
│   │   ├── wallets/         # Wallet system
│   │   ├── games/           # Game management
│   │   ├── referrals/       # Referral program
│   │   ├── admin/           # Admin management
│   │   ├── entities/        # Database entities
│   │   ├── dtos/            # Data Transfer Objects
│   │   ├── common/          # Shared utilities
│   │   ├── config/          # Configuration
│   │   └── main.ts          # Entry point
│   ├── test/                # E2E tests
│   ├── dist/                # Build output
│   ├── package.json
│   ├── tsconfig.json
│   ├── .env.example
│   └── Dockerfile
├── docker-compose.yml       # Docker setup
├── .gitignore
├── README.md
└── SETUP_GUIDE.md
```

---

## Common Commands

### Development
```bash
cd api
npm run start:dev          # Start with hot reload
npm run lint              # Run ESLint
npm run format            # Format code
```

### Database
```bash
npm run migration:generate -- -n MigrationName   # Create migration
npm run migration:run                             # Run migrations
npm run migration:revert                          # Revert last migration
```

### Testing
```bash
npm test                   # Run unit tests
npm run test:watch       # Run tests in watch mode
npm run test:cov         # Generate coverage report
npm run test:e2e         # Run E2E tests
```

### Production
```bash
npm run build            # Build for production
npm run start:prod       # Start production build
```

---

## Troubleshooting

### PostgreSQL Connection Error
```
Error: connect ECONNREFUSED 127.0.0.1:5432
```

**Solution**: 
- Verify PostgreSQL is running: `psql -U postgres`
- Check .env database credentials
- Restart PostgreSQL service

### Database Already Exists Error
```
ERROR: database "gaming_platform" already exists
```

**Solution**: Use existing database or drop it:
```sql
DROP DATABASE gaming_platform;
CREATE DATABASE gaming_platform;
```

### Port 3000 Already in Use
```
Error: listen EADDRINUSE: address already in use :::3000
```

**Solution**: 
- Change port in .env: `PORT=3001`
- Or kill process using port 3000:
  - macOS/Linux: `lsof -i :3000 | grep LISTEN | awk '{print $2}' | xargs kill`
  - Windows: `netstat -ano | findstr :3000` then `taskkill /PID <pid> /F`

### JWT Token Expired
```
Unauthorized: jwt expired
```

**Solution**: 
- Login again to get new token
- Change JWT_EXPIRATION in .env (default: 24h)

### Module Not Found Error
```
Error: Cannot find module '@nestjs/core'
```

**Solution**: Reinstall dependencies
```bash
rm -rf node_modules package-lock.json
npm install
```

### TypeORM Migration Fails
```
QueryFailedError: relation "users" does not exist
```

**Solution**: Run migrations
```bash
npm run migration:run
```

---

## Next Steps

1. **Read API Documentation**: See [api/API_DOCUMENTATION.md](./api/API_DOCUMENTATION.md)
2. **Review Database Schema**: Check entities in `api/src/entities/`
3. **Explore Example Routes**: Look at controllers in each module
4. **Set Up Frontend**: (When available)
5. **Deploy to Production**: See deployment guide
6. **Set Up Monitoring**: Configure logs and alerts

---

## Getting Help

- Check error messages carefully - they often indicate the solution
- Review API documentation
- Check TypeORM documentation: https://typeorm.io/
- Review NestJS documentation: https://docs.nestjs.com/
- Check GitHub issues
- Contact the development team

---

## Security Checklist

- [ ] Change JWT_SECRET in production
- [ ] Use HTTPS in production
- [ ] Set proper database credentials
- [ ] Enable CORS for your domain only
- [ ] Configure rate limiting
- [ ] Set up monitoring and alerting
- [ ] Regular security updates
- [ ] Database backups

---

## Performance Optimization

### Development
- Use `npm run start:dev` for hot reload
- Check database logs with `DB_LOGGING=true`
- Monitor with Chrome DevTools

### Production
- Build: `npm run build`
- Use environment-specific .env
- Enable caching
- Set up CDN for static files
- Configure database connection pooling
- Monitor with APM tools

---

Congratulations! Your Gaming Platform is now set up and ready to use. 🎉
