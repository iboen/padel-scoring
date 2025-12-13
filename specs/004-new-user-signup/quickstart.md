# Quickstart: New User Signup

## Prerequisites

- Node.js LTS
- PostgreSQL running locally (or DATABASE_URL to a Postgres instance)

## Backend

1. Configure env:
   - Copy `backend/.env.example` to `backend/.env` and set `DATABASE_URL` and `JWT_SECRET`.
2. Apply migrations:
   ```bash
   npm run migrate --workspace backend
   ```
3. Run API:
   ```bash
   npm run dev:backend
   ```
4. Health check: `GET http://localhost:3001/health`

## Frontend

1. Dev server:
   ```bash
   npm run dev:frontend
   ```
2. Visit: `http://localhost:5173/signup`

## Tests

### Backend unit/integration

```bash
npm run test --workspace backend
npm run test --workspace backend -- --coverage
```

### Frontend unit

```bash
npm run test --workspace frontend
npm run test --workspace frontend -- --coverage
```

### E2E (Cypress)

- Uses network stubbing for `/auth/signup` to validate happy path and duplicate email states without a live backend.

```bash
npm run e2e:open --workspace frontend   # interactive
npm run e2e --workspace frontend        # headless
```

## API Contract

See `specs/004-new-user-signup/contracts/signup.md` for request/response details.

## Notes

- Password policy is enforced client and server. Keep client validation in sync with backend rules in `frontend/src/utils/validation.ts`.
- JWT expiry defaults to 7d; configure via `JWT_EXPIRES_IN` if needed.
