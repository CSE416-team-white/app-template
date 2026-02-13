# utils/

Pure utility functions for the server. No Express, no Mongoose — just helpers.

## Examples

```ts
// src/utils/api-error.ts
export class ApiError extends Error {
  constructor(
    public status: number,
    message: string,
  ) {
    super(message);
    this.name = 'ApiError';
  }
}

// Usage in services:
// throw new ApiError(404, 'Team not found');
```

```ts
// src/utils/to-object-id.ts
import mongoose from 'mongoose';

export function toObjectId(id: string) {
  return new mongoose.Types.ObjectId(id);
}
```
