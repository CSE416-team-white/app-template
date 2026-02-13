# Server

Express backend with MongoDB/Mongoose and Zod validation.

## Getting Started

```bash
cp .env.example .env
npm install
npm run dev
```

Runs on `http://localhost:3001`. Health check at `http://localhost:3001/api/health`.

## Scripts

| Command              | Description                                  |
| -------------------- | -------------------------------------------- |
| `npm run dev`        | Start dev server with hot reload (tsx watch) |
| `npm run build`      | Compile TypeScript to `dist/`                |
| `npm run start`      | Run compiled production build                |
| `npm run test`       | Run tests once                               |
| `npm run test:watch` | Run tests in watch mode                      |

## Architecture

**3-layer pattern**: Routes → Services → Models

```
Request → Route (parse + validate) → Service (business logic) → Model (database) → Response
```

- **Routes** handle HTTP — parse params, call services, send responses
- **Services** contain business logic — no `req`/`res`, just data in and data out
- **Models** define the database schema — Mongoose schemas and model instances

## Project Structure

See READMEs inside each folder for details.

```
src/
├── api/
│   ├── routes/       # Route definitions
│   └── middleware/    # Express middleware (auth, validation, errors)
├── config/           # App configuration (reads .env)
├── loaders/          # App initialization (express, mongoose)
├── models/           # Mongoose schemas and models
├── services/         # Business logic layer
├── types/            # Shared TypeScript types
└── utils/            # Utility functions
```
