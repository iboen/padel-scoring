# Quickstart: Padel Scoring Website - Project Skeleton

## Prerequisites

- Node.js LTS (v18+ recommended)
- npm 9+

## Install (root)

```bash
npm install
```

This installs all workspace dependencies and generates `package-lock.json`.

## Run Frontend (Vite React TS)

```bash
npm run dev:frontend
```

- Opens on Vite's default port (typically 5173).
- Routes to verify: `/`, `/login`, `/signup`, `/profile`, `/match/new`, `/match/:id`.
- Protected routes show a placeholder auth gate and redirect to `/login`.

## Run Backend (Express TS)

```bash
npm run dev:backend
```

- Defaults to `PORT=3001` (override via `.env`).
- Health check: `curl http://localhost:3001/health` → `200` with JSON status.

## Build

```bash
npm run build:frontend
npm run build:backend
```

## Environment

- Copy `backend/.env.example` to `backend/.env` if you want to override `PORT`.

## Notes

- No database or auth wiring yet; placeholders are present for future work.
- Workspace scripts are defined in the root `package.json` for convenience.
