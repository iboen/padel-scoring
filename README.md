# Padel Scoring Website

Monorepo scaffold for a Vite React TypeScript frontend and a Node.js/Express TypeScript backend.

## Prerequisites

- Node.js LTS (18+ recommended)
- npm 9+

## Install

```bash
npm install
```

## Workspace Scripts

- `npm run dev:frontend` — start Vite dev server (routes: `/`, `/login`, `/signup`, `/profile`, `/match/new`, `/match/:id`)
- `npm run dev:backend` — start Express dev server (health at `/health`, default port `3001`)
- `npm run build:frontend` — build frontend bundle
- `npm run build:backend` — compile backend to `dist/`
- `npm run start:backend` — run compiled backend

## Structure

```
frontend/   # Vite React TS + Tailwind scaffold
backend/    # Express TS server with /health endpoint
specs/      # Feature specs, plan, tasks, quickstart
```

## Environment

- Copy `backend/.env.example` to `backend/.env` to override `PORT` (defaults to 3001).
- Frontend uses Vite defaults; adjust via Vite config or env if needed.

## Quickstart

See `specs/001-padel-scoring-setup/quickstart.md` for step-by-step run and validation.

### Signup Feature

- Backend
  - Configure env: copy `backend/.env.example` to `backend/.env`
  - Apply DB migrations:
    ```bash
    npm run migrate --workspace backend
    ```
  - Run API dev server:
    ```bash
    npm run dev:backend
    ```
- Frontend
  - Run dev server:
    ```bash
    npm run dev:frontend
    ```
  - Visit: http://localhost:5173/signup
- Tests
  - Backend unit/integration:
    ```bash
    npm run test --workspace backend
    ```
  - Frontend unit:
    ```bash
    npm run test --workspace frontend
    ```
  - E2E (Cypress):
    ```bash
    npm run e2e:open --workspace frontend   # interactive
    npm run e2e --workspace frontend        # headless
    ```

More details: `specs/004-new-user-signup/quickstart.md` and API contract in `specs/004-new-user-signup/contracts/signup.md`.
