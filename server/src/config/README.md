# config/

Environment configuration and database connection.

## Files

| File     | Description                                    |
| -------- | ---------------------------------------------- |
| `env.ts` | Reads `.env` and exports a typed config object |
| `db.ts`  | MongoDB connection via Mongoose                |

## Adding Config Values

1. Add the variable to `.env.example` with a comment
2. Add it to `env.ts`:
   ```ts
   export const env = {
     // ...existing
     redisUri: process.env.REDIS_URI || 'redis://localhost:6379',
   };
   ```
3. Import from `env` wherever needed — never read `process.env` directly elsewhere
