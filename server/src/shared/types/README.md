# shared/types/

TypeScript type extensions and declaration files.

## Files

| File           | Description                                                   |
| -------------- | ------------------------------------------------------------- |
| `express.d.ts` | Extends Express `Request` with custom fields (e.g., `userId`) |

## Adding Type Extensions

To add a field to the Express Request type:

```ts
// shared/types/express.d.ts
declare namespace Express {
  interface Request {
    userId?: string;
    apiKey?: string;
  }
}
```

For Mongoose type extensions:

```ts
// shared/types/mongoose.d.ts
// Add custom Mongoose plugin types, etc.
```
