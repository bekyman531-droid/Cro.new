# Bing X Backend

Backend implementation for the Bing X investment platform. This service provides user authentication, deposit and withdrawal submission, referral tracking, and profile management while enforcing strict business rules around financial data exposure.

## Features

- Node.js + Express.js REST API
- PostgreSQL persistence layer with automatic schema initialization
- Secure password hashing with bcrypt
- JWT-based authentication
- Referral tracking with reward qualification monitoring
- Strict handling of deposits and withdrawals (status is always `Pending`)

## Getting Started

1. **Install dependencies:**

   ```bash
   npm install
   ```

2. **Configure environment:**

   Copy `.env.example` to `.env` and adjust the values for your environment.

   ```bash
   cp .env.example .env
   ```

   Set `DATABASE_URL` to a reachable PostgreSQL instance and provide a strong `JWT_SECRET`.

3. **Run the application:**

   ```bash
   npm run start
   ```

   Or start in watch mode during development:

   ```bash
   npm run dev
   ```

The service initializes the required database tables on startup.

## API Endpoints

- `POST /auth/signup`
- `POST /auth/login`
- `POST /deposits`
- `POST /withdrawals`
- `GET /referral-link`
- `GET /referral-history`
- `POST /profile`

Refer to the route handlers in `src/routes` for request payloads and responses. None of the endpoints expose balance or financial summary information.
