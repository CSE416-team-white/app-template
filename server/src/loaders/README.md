# loaders/

App initialization. Each loader sets up one piece of the application.

## Files

| File         | Description                                            |
| ------------ | ------------------------------------------------------ |
| `express.ts` | Configures Express (cors, json, routes, error handler) |

## Registering Feature Routes

Add new feature routes in `express.ts`:

```ts
import { playerRoutes } from '../features/players/player.routes.js';
import { authRoutes } from '../features/auth/auth.routes.js';

app.use('/api/players', playerRoutes);
app.use('/api/auth', authRoutes);
```

## Adding a Loader

If you add a new external service (Redis, WebSocket, etc.):

```ts
// loaders/redis.ts
import { createClient } from 'redis';
import { env } from '../config/env.js';

export async function loadRedis() {
  const client = createClient({ url: env.redisUri });
  await client.connect();
  console.log('Connected to Redis');
  return client;
}
```

Then call it in `app.ts` before `loadExpress()`.
