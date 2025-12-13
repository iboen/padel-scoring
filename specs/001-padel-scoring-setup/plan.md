# Implementation Plan: Padel Scoring Website - Project Skeleton

**Branch**: `001-padel-scoring-setup` | **Date**: 2025-12-13 | **Spec**: [spec.md](./spec.md)
**Input**: Feature specification from `/specs/001-padel-scoring-setup/spec.md`

**Note**: This template is filled in by the `/speckit.plan` command. See `.specify/templates/commands/plan.md` for the execution workflow.

## Summary

Set up a monorepo foundation with npm workspaces that bootstraps a Vite React TypeScript frontend and a Node.js/Express TypeScript backend. Deliver root tooling (package.json, .gitignore, README) plus workspace scripts so contributors can install once and run frontend routing placeholders and a backend `/health` endpoint immediately.

## Technical Context

<!--
  ACTION REQUIRED: Replace the content in this section with the technical details
  for the project. The structure here is presented in advisory capacity to guide
  the iteration process.
-->

**Language/Version**: TypeScript; Node.js LTS; React + Vite
**Primary Dependencies**: Frontend: react, react-dom, react-router-dom, tailwindcss, autoprefixer, postcss, zustand, axios. Backend: express, pg, jsonwebtoken, bcryptjs, cors, dotenv. Tooling: Vite, ts-node-dev, TypeScript.
**Storage**: N/A for skeleton (pg driver present; no DB configured yet)
**Testing**: NEEDS CLARIFICATION (no framework specified; plan to note Vite/Vitest or Jest in future tasks)
**Target Platform**: Web frontend; Node.js backend (macOS/Linux dev)
**Project Type**: Web application (frontend + backend workspaces)
**Performance Goals**: None specified for skeleton (N/A)
**Constraints**: Single-command install; env-driven ports with sensible defaults; minimal protected-route cues only
**Scale/Scope**: Initial scaffold only; few placeholder routes/pages and one health endpoint

## Constitution Check

_GATE: Must pass before Phase 0 research. Re-check after Phase 1 design._

Constitution file is placeholder with no enforceable principles; no blocking gates identified. Proceeding with standard quality expectations (clarity, testability noted; testing framework still needs selection).

## Project Structure

### Documentation (this feature)

```text
specs/001-padel-scoring-setup/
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
└── tests/ (future)

frontend/
├── src/
│   ├── components/
│   ├── pages/
│   ├── services/
│   ├── store/
│   ├── assets/
│   └── main.tsx
└── tests/ (future)

docs/
└── specs/001-padel-scoring-setup/* (this plan + research/data-model/contracts/quickstart)
```

**Structure Decision**: Web application monorepo with separate `frontend` (Vite React TS) and `backend` (Express TS) workspaces managed via root npm workspaces; documentation under `specs/001-padel-scoring-setup/`.

## Complexity Tracking

> **Fill ONLY if Constitution Check has violations that must be justified**

| Violation | Why Needed | Simpler Alternative Rejected Because |
| --------- | ---------- | ------------------------------------ |
| _None_    | _N/A_      | _N/A_                                |
