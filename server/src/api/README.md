# api/

HTTP layer — routes and middleware.

## Structure

```
api/
├── routes/          # Route definitions
│   ├── index.ts     # Route aggregator — register all routes here
│   └── health.ts    # Example route
└── middleware/
    ├── error-handler.ts  # Centralized error handling
    └── validate.ts       # Zod request validation
```

## Adding a New Route

### 1. Create the route file

```ts
// src/api/routes/teams.ts
import { Router } from 'express';
import { validate } from '../middleware/validate.js';
import { createTeamSchema } from '../../types/team.js';
import * as teamService from '../../services/team.js';

export const teamRouter = Router();

// GET /api/teams
teamRouter.get('/', async (_req, res, next) => {
  try {
    const teams = await teamService.getAllTeams();
    res.json({ data: teams });
  } catch (err) {
    next(err);
  }
});

// POST /api/teams
teamRouter.post('/', validate(createTeamSchema), async (req, res, next) => {
  try {
    const team = await teamService.createTeam(req.body);
    res.status(201).json({ data: team });
  } catch (err) {
    next(err);
  }
});
```

### 2. Register it in the route aggregator

```ts
// src/api/routes/index.ts
import { Router } from 'express';
import { healthRouter } from './health.js';
import { teamRouter } from './teams.js';

export const routes = Router();

routes.use('/health', healthRouter);
routes.use('/teams', teamRouter);
```

## Adding Middleware

```ts
// src/api/middleware/auth.ts
import { type Request, type Response, type NextFunction } from 'express';

export function requireAuth(
  req: Request,
  res: Response,
  next: NextFunction,
): void {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) {
    res.status(401).json({ message: 'Unauthorized' });
    return;
  }
  // verify token, attach user to req, then call next()
  next();
}
```

Use it on routes:

```ts
teamRouter.post(
  '/',
  requireAuth,
  validate(createTeamSchema),
  async (req, res, next) => {
    // ...
  },
);
```
