# App Template

CSE416 Team Project — fullstack starter template.

## Tech Stack

| Layer            | Technology                            |
| ---------------- | ------------------------------------- |
| **Frontend**     | Next.js 15, React 19, Tailwind CSS 3  |
| **Backend**      | Express 4, MongoDB, Mongoose 8        |
| **Language**     | TypeScript (strict mode)              |
| **Server State** | TanStack Query (React Query) 5        |
| **HTTP Client**  | Axios                                 |
| **Validation**   | Zod (shared across client and server) |
| **Testing**      | Vitest, Testing Library               |
| **Linting**      | ESLint 9 (flat config)                |
| **Formatting**   | Prettier                              |
| **Git Hooks**    | Husky + lint-staged                   |
| **CI**           | GitHub Actions                        |

## Getting Started

### Prerequisites

- Node.js 18+
- npm
- MongoDB (local or Atlas)

### Setup

```bash
# Install root tooling (eslint, prettier, husky)
npm install

# Frontend
cd client
cp .env.example .env.local
npm install
npm run dev

# Backend (in a separate terminal)
cd server
cp .env.example .env
npm install
npm run dev
```

Client runs on `http://localhost:3000`, server on `http://localhost:3001`.

## Project Structure

```
app-template/
├── client/                     # Next.js frontend
│   └── src/
│       ├── app/                # Pages and layouts (Next.js App Router)
│       │   ├── players/
│       │   ├── rankings/
│       │   ├── draft/
│       │   └── my-team/
│       ├── features/           # Feature modules (main pattern)
│       │   ├── players/
│       │   └── draft/
│       ├── shared/             # Frontend-only shared code
│       │   ├── components/     # Reusable UI (ui/, layout/, feedback/)
│       │   ├── hooks/          # Shared hooks (useDebounce, etc.)
│       │   ├── types/          # Generic types (API shapes)
│       │   └── utils/          # Helpers (cn, formatters)
│       ├── lib/                # Library configs (axios, react-query)
│       └── testing/            # Test setup and utilities
│
├── server/                     # Express backend
│   └── src/
│       ├── features/           # Feature modules
│       │   ├── players/        # player.routes, .service, .model, .types
│       │   ├── auth/           # auth.routes, .service, middlewares/
│       │   ├── api-keys/
│       │   └── users/
│       ├── shared/             # Backend-only shared code
│       │   ├── middlewares/    # Global middleware (error-handler, validate)
│       │   ├── types/          # Type extensions (express.d.ts)
│       │   └── utils/          # Helpers (ApiError, crypto)
│       ├── config/             # env.ts + db.ts
│       └── loaders/            # Express setup
│
├── .github/workflows/          # CI (lint, typecheck, test, build)
├── .husky/                     # Git hooks (lint-staged on commit)
├── eslint.config.mjs           # Root ESLint config
└── .prettierrc                 # Shared Prettier config
```

Each folder has its own README with examples — read them to understand what goes where.

## Team Rules

### File Naming

- **Kebab-case** for all files: `get-teams.ts`, `teams-list.tsx`, `use-debounce.ts`
- Backend features use **dot notation**: `player.routes.ts`, `player.service.ts`, `player.model.ts`
- Test files sit next to the code they test: `button.tsx` + `button.test.tsx`

### Exports

- Use **named exports** everywhere (not `export default`), except for Next.js pages/layouts which require default exports

### Frontend Architecture

- **Feature-based organization** — code lives in `features/[name]/` with its own api, components, hooks, and types
- Features **cannot import from other features** — shared code goes in `shared/`
- Pages in `app/` compose feature components — they import from features, not the other way around
- Server state uses **React Query hooks** — no raw `useEffect` + `fetch`
- Use the `cn()` utility from `shared/utils/cn` for Tailwind class composition

### Backend Architecture

- **Feature-based organization** — each feature owns its routes, service, model, and types
- Routes call services, services call models — services never touch `req`/`res`
- All request validation uses **Zod schemas** via the `validate` middleware
- Use `asyncHandler()` to wrap async route handlers — no try/catch in every route
- New environment variables go in `config/env.ts` — never read `process.env` directly elsewhere
- Register new feature routes in `loaders/express.ts`

### Code Quality

- **Prettier** formats on save (configure your editor) and on commit (via Husky)
- **ESLint** catches errors — run `npm run lint` from root
- **TypeScript strict mode** — no `any` unless absolutely necessary
- **Vitest** for tests — run `npm test` in client or server

### Git Workflow

- All work goes through **feature branches + pull requests** — no direct pushes to master
- Branch naming: `feature/add-teams-page`, `fix/login-redirect`, `chore/update-deps`
- At least **1 teammate approval** before merging
- CI must pass before merging
- Husky runs **lint-staged** on every commit: ESLint + Prettier on staged files

## Scripts (root)

| Command                | Description                      |
| ---------------------- | -------------------------------- |
| `npm run dev:client`   | Start the frontend               |
| `npm run dev:server`   | Start the backend                |
| `npm run lint`         | Lint both projects               |
| `npm run format`       | Format all files with Prettier   |
| `npm run format:check` | Check formatting without writing |

## Adding a UI Library

The template uses plain Tailwind CSS. You can add a component library at any time — see `client/README.md` for setup instructions for Chakra UI, shadcn/ui, or Radix UI.
