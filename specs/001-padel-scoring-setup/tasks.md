# Tasks: Padel Scoring Website - Project Skeleton

**Input**: Design documents from `/specs/001-padel-scoring-setup/`
**Prerequisites**: plan.md (required), spec.md (required for user stories)

## Phase 1: Setup (Shared Infrastructure)

- [x] T001 [P] Add root ignore rules for Node/Vite/build/env artifacts in `.gitignore`
- [x] T002 [P] Create project README skeleton with title and sections in `README.md`
- [x] T003 [P] Create workspace directories `frontend/` and `backend/` with placeholder keepers `frontend/.gitkeep` and `backend/.gitkeep`

---

## Phase 2: Foundational (Blocking Prerequisites)

- [x] T004 Create root `package.json` defining npm workspaces (`frontend`, `backend`) and root scripts delegating to workspace dev commands

**Checkpoint**: Foundation ready - user story implementation can begin

---

## Phase 3: User Story 1 - Monorepo workspace ready (Priority: P1) 🎯 MVP

**Goal**: Single root install plus workspace-aware scripts to run frontend and backend dev servers.
**Independent Test**: From a clean clone, run `npm install` at root, then run documented scripts to start frontend and backend without extra setup.

### Implementation for User Story 1

- [x] T005 [US1] Generate root workspace lockfile by running the configured install to create `package-lock.json`
- [x] T006 [US1] Document root install and workspace dev commands (frontend/backend) in `README.md`

**Checkpoint**: User Story 1 functional and independently testable

---

## Phase 4: User Story 2 - Frontend shell with routing (Priority: P2)

**Goal**: Vite React TS frontend with Tailwind, routing, placeholder pages, and protected-route indicator.
**Independent Test**: Start `npm run dev --workspace frontend` (or root script) and confirm routes render placeholders for `/`, `/login`, `/signup`, `/profile`, `/match/new`, `/match/:id` with protected-route cues.

### Implementation for User Story 2

- [x] T007 [P] [US2] Initialize Vite React TS app files in `frontend/` (`package.json`, `tsconfig.json`, `vite.config.ts`, `index.html`)
- [x] T008 [P] [US2] Add frontend runtime deps (react, react-dom, react-router-dom, tailwindcss, autoprefixer, postcss, zustand, axios) and scripts in `frontend/package.json`
- [x] T009 [P] [US2] Configure Tailwind/PostCSS and global styles in `frontend/tailwind.config.cjs`, `frontend/postcss.config.cjs`, `frontend/src/index.css`
- [x] T010 [P] [US2] Scaffold `frontend/src/components/`, `frontend/src/pages/`, `frontend/src/services/`, `frontend/src/store/`, `frontend/src/assets/` with placeholder index files
- [x] T011 [US2] Implement router and placeholder pages for required routes in `frontend/src/main.tsx` and `frontend/src/pages/*.tsx`
- [x] T012 [US2] Add protected-route indicator/wrapper used by protected routes in `frontend/src/components/ProtectedRoute.tsx`

**Checkpoint**: User Story 2 functional and independently testable

---

## Phase 5: User Story 3 - Backend service baseline (Priority: P3)

**Goal**: Express TS backend with env-driven port, CORS, and `/health` returning 200 JSON status.
**Independent Test**: Start backend dev script and `curl http://localhost:<PORT>/health` to receive 200 with status payload.

### Implementation for User Story 3

- [x] T013 [P] [US3] Initialize backend Node project and TypeScript config in `backend/package.json` and `backend/tsconfig.json`
- [x] T014 [P] [US3] Add backend runtime deps (express, pg, jsonwebtoken, bcryptjs, cors, dotenv) and dev deps (typescript, ts-node-dev, @types/\*) in `backend/package.json`
- [x] T015 [P] [US3] Scaffold backend folders with keepers `backend/src/controllers/.gitkeep`, `backend/src/routes/.gitkeep`, `backend/src/models/.gitkeep`, `backend/src/middleware/.gitkeep`, `backend/src/config/.gitkeep`, `backend/src/utils/.gitkeep`
- [x] T016 [US3] Implement Express server entry with env-based port default, CORS, and GET `/health` returning 200 JSON in `backend/src/index.ts`
- [x] T017 [US3] Add backend env example documenting PORT default in `backend/.env.example`
- [x] T018 [US3] Add backend scripts for dev (`ts-node-dev src/index.ts`), build (`tsc`), and start (`node dist/index.js`) in `backend/package.json`

**Checkpoint**: User Story 3 functional and independently testable

---

## Phase 6: Polish & Cross-Cutting Concerns

- [x] T019 [P] Document quickstart with verified install/run steps and port defaults in `specs/001-padel-scoring-setup/quickstart.md`
- [x] T020 [P] Refresh `README.md` with final command summary and link to quickstart after completing all stories

---

## Dependencies & Execution Order

- Setup (Phase 1) → Foundational (Phase 2) → US1 → US2 → US3 → Polish.
- US1 depends on Foundational; US2 and US3 depend on Foundational and benefit from US1 lockfile but remain independently testable once foundation is ready.
- Polish depends on completion of targeted user stories.

## Parallel Execution Examples

- US2: Tasks T007–T010 can proceed in parallel (different files) before wiring routes in T011; T012 follows router wiring.
- US3: Tasks T013–T015 can run in parallel (distinct files) before implementing the server in T016; T017 and T018 can run after T013/T014.
- Setup: T001–T003 can proceed in parallel (different files/paths).

## Implementation Strategy

- MVP first: Complete Setup → Foundational → US1; validate single-command install and workspace scripts.
- Incrementally add US2 (frontend shell) then US3 (backend baseline), validating each independently via their checks.
- Keep tasks parallel where marked [P] to accelerate without file conflicts; avoid merging until checkpoints pass.
