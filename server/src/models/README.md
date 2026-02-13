# models/

Mongoose schemas and models. Each file defines one collection.

## Adding a Model

```ts
// src/models/team.ts
import mongoose, { Schema, type InferSchemaType } from 'mongoose';

const teamSchema = new Schema(
  {
    name: { type: String, required: true },
    owner: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    members: [{ type: Schema.Types.ObjectId, ref: 'User' }],
  },
  { timestamps: true },
);

export type TeamDocument = InferSchemaType<typeof teamSchema>;
export const Team = mongoose.model('Team', teamSchema);
```

## Conventions

- One model per file, kebab-case filename matching the collection (e.g., `team.ts`, `user.ts`)
- Use `{ timestamps: true }` to auto-add `createdAt` and `updatedAt`
- Use `InferSchemaType` to derive the TypeScript type from the schema
- Export both the type and the model
- Models are imported by **services**, never directly by routes
