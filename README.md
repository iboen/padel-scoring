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
