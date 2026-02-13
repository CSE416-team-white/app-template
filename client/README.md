# Client

Next.js frontend with React, Tailwind CSS, and TanStack Query.

## Getting Started

```bash
cp .env.example .env.local
npm install
npm run dev
```

Runs on `http://localhost:3000`.

## Scripts

| Command              | Description             |
| -------------------- | ----------------------- |
| `npm run dev`        | Start dev server        |
| `npm run build`      | Production build        |
| `npm run start`      | Serve production build  |
| `npm run lint`       | Run ESLint              |
| `npm run test`       | Run tests once          |
| `npm run test:watch` | Run tests in watch mode |

## Adding a UI Library

This template uses plain Tailwind. You can add any UI library on top:

**Chakra UI:**

```bash
npm install @chakra-ui/react @emotion/react @emotion/styled framer-motion
```

Then wrap your app in `<ChakraProvider>` inside `src/app/providers.tsx`.

**shadcn/ui:**

```bash
npx shadcn-ui@latest init
```

Components go in `src/components/ui/` — already set up for this pattern.

**Radix UI (headless):**

```bash
npm install @radix-ui/react-dialog @radix-ui/react-dropdown-menu
# install primitives as needed
```

Style them with Tailwind in `src/components/ui/`.

## Project Structure

See READMEs inside each folder for details.

```
src/
├── app/           # Next.js App Router (pages, layouts, providers)
├── components/    # Shared UI components
├── features/      # Feature modules (main organizational pattern)
├── hooks/         # Shared custom hooks
├── lib/           # Configured libraries (axios, react-query)
├── testing/       # Test utilities and setup
├── types/         # Shared TypeScript types
└── utils/         # Utility functions
```
