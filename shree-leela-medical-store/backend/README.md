# Shree Leela General Medical Stores Backend

## Setup

1. Copy `.env.example` to `.env` and fill in all secrets.
2. Run `npm install` to install dependencies.
3. Use `npm run dev` for development (nodemon) or `npm start` for production.

## Scripts
- `npm run dev` — Start server with nodemon
- `npm start` — Start server
- `npm run lint` — Lint code

## Security
- Helmet, rate limiting, JWT, bcrypt, and environment variables are used for security.

## Structure
- Modular controller-service pattern
- All business logic in services
- All routes protected by middleware

## Environment Variables
See `.env` for required variables.

---

