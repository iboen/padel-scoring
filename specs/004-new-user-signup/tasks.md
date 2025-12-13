# Tasks: New User Signup

**Input**: Design documents from `/specs/004-new-user-signup/`
**Prerequisites**: plan.md (required), spec.md (required for user stories)

## Phase 1: Setup (Shared Infrastructure)

- [x] T001 [P] Add lint/format configs (ESLint + Prettier) shared for frontend/backend in `.eslintrc.json` and `.prettierrc`
- [x] T002 [P] Add NPM scripts to run lint/format in root `package.json` and workspace `package.json` files

---

## Phase 2: Foundational (Blocking Prerequisites)

- [x] T003 [P] Add backend environment variables for DB and JWT in `backend/.env.example` (e.g., `DATABASE_URL`, `JWT_SECRET`)
- [x] T004 [P] Configure backend DB connection pool in `backend/src/config/db.ts` using `pg` and env vars
- [x] T005 [P] Create simple SQL migration for users table with unique email in `backend/migrations/001_create_users.sql`
- [x] T006 Add migration runner script (node/ts) to apply SQL files sequentially in `backend/scripts/migrate.ts` and npm script hook in `backend/package.json`
- [x] T007 Define password policy helper (length/upper/lower/number/special) in `backend/src/utils/passwordPolicy.ts`

**Checkpoint**: Foundation ready - user story work can begin.

---

## Phase 3: User Story 1 - Guided signup with auto-login (Priority: P1) 🎯 MVP

**Goal**: Users can sign up with validated inputs, are auto-logged-in, and redirected to profile; errors are clear and blocking when invalid.
**Independent Test**: Fill signup form with valid data → account created → token issued → redirected to `/profile`; invalid inputs or duplicate email show errors and block submission.

### Tests for User Story 1 (aligned with constitution)

- [x] T008 [P] [US1] Frontend unit test for form validation/enabled state in `frontend/src/__tests__/SignupPage.test.tsx`
- [x] T009 [P] [US1] Backend unit/integration tests for signup API (success, duplicate email, password policy) in `backend/tests/signup.test.ts`
- [x] T010 [P] [US1] E2E/Cypress test covering happy path and duplicate email in `frontend/tests/e2e/signup.cy.ts`

### Implementation for User Story 1

- [x] T011 [P] [US1] Implement password policy enforcement in `frontend/src/utils/validation.ts` to mirror backend rules
- [x] T012 [P] [US1] Build signup form UI with show/hide password toggles and disabled submit until valid in `frontend/src/pages/SignupPage.tsx`
- [x] T013 [P] [US1] Add client-side error rendering for policy, mismatch, and empty field states in `frontend/src/pages/SignupPage.tsx`
- [x] T014 [P] [US1] Implement auth API client for signup (POST) in `frontend/src/services/auth.ts` with error mapping (duplicate email, generic)
- [x] T015 [US1] Implement auth store/session handling (token storage + redirect on success) in `frontend/src/store/auth.ts`
- [x] T016 [US1] Wire signup submission to auto-login and redirect to `/profile` on success in `frontend/src/pages/SignupPage.tsx`
- [x] T011 [P] [US1] Implement password policy enforcement in `frontend/src/utils/validation.ts` to mirror backend rules
- [x] T012 [P] [US1] Build signup form UI with show/hide password toggles and disabled submit until valid in `frontend/src/pages/SignupPage.tsx`
- [x] T013 [P] [US1] Add client-side error rendering for policy, mismatch, and empty field states in `frontend/src/pages/SignupPage.tsx`
- [x] T014 [P] [US1] Implement auth API client for signup (POST) in `frontend/src/services/auth.ts` with error mapping (duplicate email, generic)
- [x] T015 [US1] Implement auth store/session handling (token storage + redirect on success) in `frontend/src/store/auth.ts`
- [x] T016 [US1] Wire signup submission to auto-login and redirect to `/profile` on success in `frontend/src/pages/SignupPage.tsx`
- [x] T009 [P] [US1] Backend unit/integration tests for signup API (success, duplicate email, password policy) in `backend/tests/signup.test.ts`
- [x] T017 [P] [US1] Add backend user model with create/find-by-email using `pg` in `backend/src/models/userModel.ts`
- [x] T018 [P] [US1] Add auth controller for signup with password hashing, duplicate check, JWT issuance in `backend/src/controllers/authController.ts`
- [x] T019 [P] [US1] Register signup route and validation in `backend/src/routes/authRoutes.ts` and mount in `backend/src/index.ts`
- [x] T020 [US1] Add backend validation/middleware for request body and error handling responses in `backend/src/middleware/validateSignup.ts`
- [x] T021 [US1] Persist session token strategy (JWT) and response shape in `backend/src/controllers/authController.ts` and document expected payload

**Checkpoint**: User Story 1 fully functional and independently testable.

---

## Phase 4: Polish & Cross-Cutting Concerns

- [x] T022 [P] Document signup API contract and request/response examples in `specs/004-new-user-signup/contracts/signup.md`
- [x] T023 [P] Update quickstart with signup run/test steps in `specs/004-new-user-signup/quickstart.md`
- [x] T024 [P] Update root `README.md` with signup instructions and testing commands
- [x] T025 Run lint/format and ensure tests for this feature pass; note coverage in `specs/004-new-user-signup/quickstart.md`
- [x] T024 [P] Update root `README.md` with signup instructions and testing commands
- [x] T025 Run lint/format and ensure tests for this feature pass; note coverage in `specs/004-new-user-signup/quickstart.md`

---

## Dependencies & Execution Order

- Setup → Foundational → US1 → Polish.
- US1 depends on Foundational (DB config, password policy helper) and benefits from Setup lint/format.
- Tests (T008–T010) can be authored early but should be run after implementation; E2E depends on working frontend/backend wiring.

## Parallel Execution Examples

- Foundational: T003–T005 can proceed in parallel; T006 depends on migrations existing; T007 parallel.
- US1 Frontend: T011–T014 can run in parallel; T015–T016 after API client exists; T012/T013 can proceed with mock data before API wiring.
- US1 Backend: T017–T020 can proceed in parallel once DB config exists; T021 follows controller/route implementation.

## Implementation Strategy

- MVP: finish Foundational, then implement backend signup + frontend form wiring, then run tests (unit + E2E).
- Address lint/format early to avoid churn; ensure password policy parity between client and server.
- Validate with E2E after unit/integration tests to confirm auto-login + redirect behavior.
