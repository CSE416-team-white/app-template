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
├── client/                 # Next.js frontend
│   └── src/
│       ├── app/            # Pages and layouts (App Router)
│       ├── components/     # Shared UI components
│       ├── features/       # Feature modules (main pattern)
│       ├── hooks/          # Shared custom hooks
│       ├── lib/            # Configured libraries (axios, react-query)
│       ├── testing/        # Test setup and utilities
│       ├── types/          # Shared TypeScript types
│       └── utils/          # Utility functions
│
├── server/                 # Express backend
│   └── src/
│       ├── api/            # Routes and middleware
│       ├── config/         # Environment config
│       ├── loaders/        # App initialization
│       ├── models/         # Mongoose schemas
│       ├── services/       # Business logic
│       ├── types/          # Types and Zod schemas
│       └── utils/          # Utility functions
│
├── eslint.config.mjs       # Shared ESLint config
├── .prettierrc             # Shared Prettier config
└── .husky/                 # Git hooks (lint-staged on commit)
```

Each folder has its own README with examples — read them to understand what goes where.

## Team Rules

### File Naming

- **Kebab-case** for all files: `get-teams.ts`, `teams-list.tsx`, `use-debounce.ts`
- Test files sit next to the code they test: `button.tsx` + `button.test.tsx`

### Exports

- Use **named exports** everywhere (not `export default`), except for Next.js pages/layouts which require default exports

### Frontend Architecture

- **Feature-based organization** — code lives in `features/[name]/` with its own api, components, hooks, and types
- Features **cannot import from other features** — shared code goes in `components/`, `hooks/`, or `types/`
- Pages compose feature components — they import from features, not the other way around
- Server state uses **React Query hooks** — no raw `useEffect` + `fetch`
- Use the `cn()` utility for Tailwind class composition

### Backend Architecture

- **3-layer pattern**: Route → Service → Model
- Routes handle HTTP (parsing, status codes). Services handle logic. Models handle the database.
- Services take and return **plain data** — no `req`/`res` objects
- All request validation uses **Zod schemas** via the `validate` middleware
- New environment variables go in `config/index.ts` — never read `process.env` directly elsewhere
- New initialization steps go in `loaders/` — keep `app.ts` clean

### Code Quality

- **Prettier** formats on save (configure your editor) and on commit (via Husky)
- **ESLint** catches errors — run `npm run lint` from root
- **TypeScript strict mode** — no `any` unless absolutely necessary
- **Vitest** for tests — run `npm test` in client or server

### Git Workflow

- Husky runs **lint-staged** on every commit: ESLint + Prettier on staged `.ts`/`.tsx` files
- Commits should pass linting before being pushed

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
