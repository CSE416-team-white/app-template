# features/

Feature modules — each feature owns its routes, service, model, and types in one place.

## Structure

```
features/
├── players/
│   ├── player.routes.ts    # Express routes for /api/players
│   ├── player.service.ts   # Business logic
│   ├── player.model.ts     # Mongoose schema + model
│   └── player.types.ts     # Zod schemas + TypeScript types
│
├── auth/
│   ├── auth.routes.ts
│   ├── auth.service.ts
│   ├── auth.types.ts
│   └── middlewares/         # Feature-specific middleware
│       ├── api-key.middleware.ts
│       └── rate-limit.middleware.ts
│
├── api-keys/
│   ├── api-key.routes.ts
│   ├── api-key.service.ts
│   ├── api-key.model.ts
│   └── api-key.types.ts
│
└── users/
    ├── user.model.ts
    ├── user.service.ts
    └── user.types.ts
```

## Adding a New Feature

### 1. Define types + validation (`player.types.ts`)

```ts
import { z } from 'zod';

export const createPlayerSchema = z.object({
  name: z.string().min(1),
  position: z.string(),
  team: z.string(),
});

export type CreatePlayerInput = z.infer<typeof createPlayerSchema>;
```

### 2. Create the model (`player.model.ts`)

```ts
import mongoose, { Schema, type InferSchemaType } from 'mongoose';

const playerSchema = new Schema(
  {
    name: { type: String, required: true },
    position: { type: String, required: true },
    team: { type: String, required: true },
  },
  { timestamps: true },
);

export type PlayerDocument = InferSchemaType<typeof playerSchema>;
export const Player = mongoose.model('Player', playerSchema);
```

### 3. Write the service (`player.service.ts`)

```ts
import { Player } from './player.model.js';
import { type CreatePlayerInput } from './player.types.js';
import { ApiError } from '../../shared/utils/api-error.js';

export async function getAllPlayers() {
  return Player.find().lean();
}

export async function createPlayer(data: CreatePlayerInput) {
  return Player.create(data);
}

export async function getPlayerById(id: string) {
  const player = await Player.findById(id).lean();
  if (!player) throw new ApiError(404, 'Player not found');
  return player;
}
```

### 4. Create routes (`player.routes.ts`)

```ts
import { Router } from 'express';
import { validate } from '../../shared/middlewares/validate.js';
import { asyncHandler } from '../../shared/middlewares/async-handler.js';
import { createPlayerSchema } from './player.types.js';
import * as playerService from './player.service.js';

export const playerRoutes = Router();

playerRoutes.get(
  '/',
  asyncHandler(async (_req, res) => {
    const players = await playerService.getAllPlayers();
    res.json({ data: players });
  }),
);

playerRoutes.post(
  '/',
  validate(createPlayerSchema),
  asyncHandler(async (req, res) => {
    const player = await playerService.createPlayer(req.body);
    res.status(201).json({ data: player });
  }),
);
```

### 5. Register in `loaders/express.ts`

```ts
import { playerRoutes } from '../features/players/player.routes.js';
app.use('/api/players', playerRoutes);
```

## Rules

- Each feature is self-contained — routes, service, model, types all together
- Features import from `shared/` for global middleware, utils, and types
- Features should not import from other features — if needed, extract to `shared/`
- File naming: `[feature].[layer].ts` (e.g., `player.routes.ts`, `player.service.ts`)
