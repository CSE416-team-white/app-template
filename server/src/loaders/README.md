# loaders/

App initialization — each loader sets up one piece of the application.

## Files

| File          | Description                                                    |
| ------------- | -------------------------------------------------------------- |
| `index.ts`    | Orchestrates all loaders in order                              |
| `express.ts`  | Configures Express (cors, json parsing, routes, error handler) |
| `mongoose.ts` | Connects to MongoDB                                            |

## Adding a Loader

Example: adding a Redis connection.

```ts
// src/loaders/redis.ts
import { createClient } from 'redis';
import { config } from '../config/index.js';

export async function loadRedis() {
  const client = createClient({ url: config.redisUri });
  await client.connect();
  console.log('Connected to Redis');
  return client;
}
```

Then add it to the orchestrator:

```ts
// src/loaders/index.ts
import { type Express } from 'express';
import { loadExpress } from './express.js';
import { loadMongoose } from './mongoose.js';
import { loadRedis } from './redis.js';

export async function loadAll(app: Express): Promise<void> {
  await loadMongoose();
  await loadRedis();
  loadExpress(app);
  console.log('All loaders finished');
}
```
