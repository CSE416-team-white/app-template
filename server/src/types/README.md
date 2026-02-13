# types/

Shared TypeScript types and Zod schemas for the server.

## Adding Types

```ts
// src/types/team.ts
import { z } from 'zod';

// Zod schema — use with the validate middleware
export const createTeamSchema = z.object({
  name: z.string().min(1, 'Name is required').max(100),
});

export const updateTeamSchema = z.object({
  name: z.string().min(1).max(100).optional(),
});

// TypeScript types derived from Zod
export type CreateTeamInput = z.infer<typeof createTeamSchema>;
export type UpdateTeamInput = z.infer<typeof updateTeamSchema>;
```

## Conventions

- Define Zod schemas here for request validation
- Use `z.infer<>` to derive TypeScript types from Zod schemas — single source of truth
- For Mongoose document types, use `InferSchemaType` in the model file instead
