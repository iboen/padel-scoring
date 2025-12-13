# Implementation Plan: New User Signup

**Branch**: `004-new-user-signup` | **Date**: 2025-12-13 | **Spec**: [spec.md](./spec.md)
**Input**: Feature specification from `/specs/004-new-user-signup/spec.md`

**Note**: This template is filled in by the `/speckit.plan` command. See `.specify/templates/commands/plan.md` for the execution workflow.

## Summary

Implement a validated signup flow that collects name, email, password, and confirm password; enforces password policy; prevents submission until inputs are valid; surfaces duplicate-email and password errors; auto-logs in the new user on success and redirects to profile while preserving form state on errors.

## Technical Context

<!--
  ACTION REQUIRED: Replace the content in this section with the technical details
  for the project. The structure here is presented in advisory capacity to guide
  the iteration process.
-->

**Language/Version**: TypeScript (frontend and backend), Node.js LTS, React + Vite
**Primary Dependencies**: Frontend: react, react-router-dom, tailwindcss, zustand (as needed), axios. Backend: express, pg, jsonwebtoken, bcryptjs, cors, dotenv. Styling: Tailwind. Auth: JWT-based per constitution.
**Storage**: PostgreSQL (account persistence; existing driver present, connection/config needed)
**Testing**: Jest + React Testing Library for frontend; Jest (or Mocha) for backend; Cypress for E2E; target ≥80% coverage for new code per constitution.
**Target Platform**: Web frontend; Node.js API backend
**Project Type**: Web application (frontend + backend workspaces)
**Performance Goals**: Signup request should complete and redirect within ~5s on nominal networks; keep client validation instant.
**Constraints**: WCAG 2.1-friendly UI, responsive layout, TypeScript-only codebase, ESLint + Prettier required, REST + JWT auth model, password policy enforcement client/server, dependency audits clean.
**Scale/Scope**: Single signup flow with auto-login and profile redirect; limited to one user story (P1) for this feature.

## Constitution Check

_GATE: Must pass before Phase 0 research. Re-check after Phase 1 design._

- **Stack**: Must stay on React TS + Vite frontend; Express TS backend; PostgreSQL; JWT auth. ✔ Planned.
- **Code Quality**: TypeScript everywhere; introduce ESLint + Prettier configs if missing. ⚠ Requires adding/enforcing lint/format in plan.
- **Testing**: Jest + RTL frontend; Jest/Mocha backend; Cypress E2E; ≥80% coverage for new code. ⚠ Testing harness not yet present—must be added in design.
- **UI/UX**: Clean, responsive, WCAG 2.1-aligned; provide accessible form controls, error text, and focus management. ⚠ Ensure design covers accessibility cues.
- **API Design**: RESTful, JWT auth; consistent errors. ✔ Align signup endpoint to these rules.
- **Dependencies**: Minimize, document, and avoid vulnerabilities; run audits. ⚠ Plan to audit/add minimal libs only.

Proceed with design noting the above requirements to satisfy gates.

## Project Structure

### Documentation (this feature)

```text
specs/004-new-user-signup/
├── plan.md              # This file (/speckit.plan command output)
├── research.md          # Phase 0 output (/speckit.plan command)
├── data-model.md        # Phase 1 output (/speckit.plan command)
├── quickstart.md        # Phase 1 output (/speckit.plan command)
├── contracts/           # Phase 1 output (/speckit.plan command)
└── tasks.md             # Phase 2 output (/speckit.tasks command - NOT created by /speckit.plan)
```

### Source Code (repository root)

<!--
  ACTION REQUIRED: Replace the placeholder tree below with the concrete layout
  for this feature. Delete unused options and expand the chosen structure with
  real paths (e.g., apps/admin, packages/something). The delivered plan must
  not include Option labels.
-->

```text
backend/
├── src/
│   ├── controllers/
│   ├── routes/
│   ├── models/
│   ├── middleware/
│   ├── config/
│   ├── utils/
│   └── index.ts
└── tests/               # add unit/integration per constitution

frontend/
├── src/
│   ├── components/
│   ├── pages/
│   ├── services/
│   ├── store/
│   ├── assets/
│   └── main.tsx
└── tests/               # add unit/E2E scaffolds per constitution

docs/
└── specs/004-new-user-signup/* (plan + research/data-model/contracts/quickstart)
```

**Structure Decision**: Continue web monorepo with `frontend` (React/Vite/TS) and `backend` (Express/TS) workspaces plus tests directories to satisfy testing gates; documentation under `specs/004-new-user-signup/`.

## Complexity Tracking

> **Fill ONLY if Constitution Check has violations that must be justified**

| Violation | Why Needed | Simpler Alternative Rejected Because |
| --------- | ---------- | ------------------------------------ |
| _None_    | _N/A_      | _N/A_                                |
